<?php

declare(strict_types=1);

/**
 * Seed 0003 — optional admin account.
 *
 * No credentials are stored in this repository. Set SOUK_ADMIN_EMAIL and
 * SOUK_ADMIN_PASSWORD in the shell before seeding, or create the account with
 * `php bin/console.php user:create you@example.com`.
 */
return [
    'name' => '0003_seed_admin_account',
    'run' => static function (SoukAlAhad\Support\Database $database, SoukAlAhad\Support\Config $config, SoukAlAhad\Support\Paths $paths): string {
        $email = strtolower(trim((string) getenv('SOUK_ADMIN_EMAIL')));
        $password = (string) getenv('SOUK_ADMIN_PASSWORD');

        if ($email === '' || $password === '') {
            return 'skipped (set SOUK_ADMIN_EMAIL and SOUK_ADMIN_PASSWORD, or use bin/console.php user:create)';
        }

        if (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
            return 'skipped (SOUK_ADMIN_EMAIL is not a valid address)';
        }

        if (strlen($password) < 12) {
            return 'skipped (SOUK_ADMIN_PASSWORD must be at least 12 characters)';
        }

        $repository = new SoukAlAhad\Repositories\UserRepository($database);
        if ($repository->findByEmail($email) !== null) {
            return 'skipped (an account already exists for that address)';
        }

        $id = $repository->create($email, password_hash($password, PASSWORD_ARGON2ID), 'Administrator');

        return 'created account #' . $id;
    },
];
