<?php

declare(strict_types=1);

/**
 * Private command line tool.
 *
 * Usage:
 *   php bin/console.php migrate                        Run pending migrations
 *   php bin/console.php seed                           Load the seed data
 *   php bin/console.php user:create you@example.com    Create an admin account
 *   php bin/console.php cleanup                        Run the retention cleanup
 *   php bin/console.php list                           List the registered routes
 */

require dirname(__DIR__) . '/app/bootstrap.php';

use PDOException;
use SoukAlAhad\Http\Request;
use SoukAlAhad\Repositories\AuditRepository;
use SoukAlAhad\Repositories\ConsentRepository;
use SoukAlAhad\Repositories\UserRepository;
use SoukAlAhad\Services\ConsentService;
use SoukAlAhad\Services\RetentionService;
use SoukAlAhad\Support\Config;
use SoukAlAhad\Support\Database;
use SoukAlAhad\Support\Logger;
use SoukAlAhad\Support\Paths;
use SoukAlAhad\Support\RateLimiter;
use SoukAlAhad\Support\Schema;

$paths = new Paths(SOUK_PRIVATE_ROOT);
$paths->ensureStorage();
$config = Config::load($paths->configFile());
date_default_timezone_set($config->string('app.timezone', 'UTC'));

function out(string $line = ''): void
{
    echo $line . "\n";
}

function fail(string $line): never
{
    fwrite(STDERR, $line . "\n");
    exit(1);
}

$command = $argv[1] ?? 'help';
$database = new Database($config);
$driver = $database->driver();

switch ($command) {
    case 'migrate':
        out('Running migrations (' . $driver . ').');

        if (!$database->tableExists('migrations')) {
            // The bookkeeping table is created by 0001; create it first so the
            // run can be recorded.
            $statements = Schema::create('migrations', static function (SoukAlAhad\Support\Table $table): void {
                $table->increments('id');
                $table->string('name', 190);
                $table->dateTime('applied_at');
                $table->unique('name');
            }, $driver);

            foreach ($statements as $sql) {
                $database->pdo()->exec($sql);
            }
            out('Created the migrations table.');
        }

        $applied = array_map(
            static fn (array $row): string => (string) $row['name'],
            $database->select('SELECT name FROM migrations ORDER BY id')
        );

        $files = glob($paths->migrationsDir() . '/*.php') ?: [];
        sort($files);

        foreach ($files as $file) {
            $migration = require $file;
            $name = (string) ($migration['name'] ?? basename($file));

            if (in_array($name, $applied, true)) {
                out('  skip    ' . $name);
                continue;
            }

            $statements = ($migration['up'])($driver);
            foreach ($statements as $sql) {
                try {
                    $database->pdo()->exec($sql);
                } catch (PDOException $error) {
                    // MySQL has no CREATE INDEX IF NOT EXISTS, so an index that
                    // already exists is not a failure.
                    if ($driver !== 'mysql' || $error->getCode() !== '1061') {
                        throw $error;
                    }
                }
            }

            $database->insert('migrations', ['name' => $name, 'applied_at' => gmdate('Y-m-d H:i:s')]);
            out('  applied ' . $name . ' (' . count($statements) . ' statements)');
        }

        out('Migrations complete.');
        break;

    case 'seed':
        out('Seeding.');
        $files = glob($paths->seedsDir() . '/*.php') ?: [];
        sort($files);

        foreach ($files as $file) {
            $seeder = require $file;
            $name = (string) ($seeder['name'] ?? basename($file));
            $result = ($seeder['run'])($database, $config, $paths);
            out('  ' . $name . ': ' . (string) $result);
        }

        out('Seeding complete.');
        break;

    case 'user:create':
        $logger = new Logger($paths);
        $email = strtolower(trim((string) ($argv[2] ?? '')));
        if ($email === '' || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
            fail('Usage: php bin/console.php user:create you@example.com "Display name"');
        }

        $displayName = trim((string) ($argv[3] ?? ''));
        if ($displayName === '') {
            $displayName = 'Administrator';
        }

        $password = (string) ($argv[4] ?? '');
        if ($password === '') {
            $password = bin2hex(random_bytes(9));
            out('Generated password: ' . $password);
            out('Store it in a password manager now; it is not shown again.');
        }

        $users = new UserRepository($database);
        if ($users->findByEmail($email) !== null) {
            fail('An account already exists for ' . $email);
        }

        $auth = new SoukAlAhad\Support\Auth(
            new SoukAlAhad\Support\Session($config, $paths, $logger),
            $users,
            new SoukAlAhad\Support\RateLimiter($database, $config, $logger),
            new SoukAlAhad\Support\AuditLogger($database, $logger),
            $config
        );

        $id = $users->create($email, $auth->hash($password), $displayName);
        out('Created admin account #' . $id . ' for ' . $email);
        break;

    case 'cleanup':
        $logger = new Logger($paths);
        $consent = new ConsentService(
            new ConsentRepository($database),
            $config,
            Request::fromGlobals()
        );
        $retention = new RetentionService(
            new AuditRepository($database),
            $consent,
            new RateLimiter($database, $config, $logger)
        );

        $result = $retention->run();
        out(sprintf(
            'Removed %d audit rows, %d consent rows and %d login attempts.',
            $result['audit_log'],
            $result['consents'],
            $result['login_attempts']
        ));
        break;

    case 'list':
        $router = new SoukAlAhad\Http\Router();
        $routes = require $paths->privateRoot() . '/routes/web.php';
        $routes($router);

        foreach ($router->all() as $route) {
            out(str_pad($route['method'], 6) . ' ' . $route['pattern']);
        }
        break;

    default:
        out('Usage:');
        out('  php bin/console.php migrate');
        out('  php bin/console.php seed');
        out('  php bin/console.php user:create you@example.com "Display name"');
        out('  php bin/console.php cleanup');
        out('  php bin/console.php list');
        exit(1);
}

exit(0);
