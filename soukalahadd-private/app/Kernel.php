<?php

declare(strict_types=1);

namespace SoukAlAhad;

use SoukAlAhad\Http\HttpException;
use SoukAlAhad\Http\Request;
use SoukAlAhad\Http\Response;
use SoukAlAhad\Http\Router;
use SoukAlAhad\Support\AuditLogger;
use SoukAlAhad\Support\Auth;
use SoukAlAhad\Support\Config;
use SoukAlAhad\Support\Container;
use SoukAlAhad\Support\Csrf;
use SoukAlAhad\Support\Database;
use SoukAlAhad\Support\Flash;
use SoukAlAhad\Support\Logger;
use SoukAlAhad\Support\Paths;
use SoukAlAhad\Support\RateLimiter;
use SoukAlAhad\Support\Session;
use SoukAlAhad\Support\SiteContext;
use SoukAlAhad\Support\Uploader;
use SoukAlAhad\Support\View;
use SoukAlAhad\Repositories\ArticleRepository;
use SoukAlAhad\Repositories\ImageRepository;
use SoukAlAhad\Repositories\ShopRepository;
use SoukAlAhad\Repositories\UserRepository;
use SoukAlAhad\Repositories\AdRepository;
use SoukAlAhad\Repositories\ConsentRepository;
use SoukAlAhad\Repositories\AuditRepository;
use SoukAlAhad\Services\SiteMapService;
use SoukAlAhad\Services\PageRegistry;
use SoukAlAhad\Services\ConsentService;

/**
 * Wires the application together and handles one request.
 */
final class Kernel
{
    private Container $container;
    private Router $router;

    public function __construct(private string $privateRoot)
    {
        $this->container = new Container();
        $this->registerServices();
        $this->router = $this->buildRouter();
    }

    public static function fromGlobals(string $privateRoot): self
    {
        return new self($privateRoot);
    }

    public function container(): Container
    {
        return $this->container;
    }

    public function router(): Router
    {
        return $this->router;
    }

    public function handle(): Response
    {
        $request = $this->container->make(Request::class);
        $config = $this->container->make(Config::class);
        $logger = $this->container->make(Logger::class);

        date_default_timezone_set($config->string('app.timezone', 'UTC'));

        try {
            $response = $this->router->run($request->method(), $request->path(), $this->container);
        } catch (HttpException $exception) {
            $response = $this->renderError($exception->statusCode(), $exception->getMessage(), $exception->headers());
        } catch (\Throwable $exception) {
            $logger->error('Unhandled exception', [
                'message' => $exception->getMessage(),
                'file' => $exception->getFile() . ':' . $exception->getLine(),
            ]);

            if ($config->bool('app.debug', false)) {
                throw $exception;
            }

            $response = $this->renderError(500, 'Something went wrong while preparing that page.');
        }

        $response->header('X-Content-Type-Options', 'nosniff');
        $response->header('Referrer-Policy', 'strict-origin-when-cross-origin');
        $response->header('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), fullscreen=*');
        $response->header(
            'Content-Security-Policy',
            "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; "
            . "img-src 'self' data:; font-src 'self'; connect-src 'self'; "
            . "frame-src https://www.youtube-nocookie.com; object-src 'none'; base-uri 'self'; "
            . "form-action 'self'; frame-ancestors 'self'"
        );

        return $response;
    }

    /** @param array<string, string> $headers */
    private function renderError(int $status, string $message, array $headers = []): Response
    {
        $view = $this->container->make(View::class);
        $site = $this->container->make(SiteContext::class);
        $template = match ($status) {
            403 => 'errors/403',
            404 => 'errors/404',
            500, 503 => 'errors/500',
            default => 'errors/404',
        };

        try {
            $body = $view->render($template, [
                'status' => $status,
                'message' => $message,
                'site' => $site,
            ]);
        } catch (\Throwable $exception) {
            $body = '<!doctype html><meta charset="utf-8"><title>' . $status . '</title><h1>' . $status . '</h1><p>'
                . htmlspecialchars($message, ENT_QUOTES, 'UTF-8') . '</p>';
        }

        return Response::create($body, $status, $headers);
    }

    private function registerServices(): void
    {
        $paths = new Paths($this->privateRoot);
        $this->container->instance(Paths::class, $paths);

        $config = Config::load($paths->configFile());
        $this->container->instance(Config::class, $config);

        $this->container->instance(Request::class, Request::fromGlobals());

        $logger = new Logger($paths);
        $this->container->instance(Logger::class, $logger);

        $this->container->singleton(Database::class, static fn (Container $c): Database => new Database(
            $c->make(Config::class),
            $c->make(Logger::class)
        ));

        $this->container->singleton(View::class, static fn (Container $c): View => new View($c->make(Paths::class)));
        $this->container->singleton(SiteContext::class, static fn (Container $c): SiteContext => new SiteContext(
            $c->make(Config::class),
            $c->make(Request::class)
        ));
        $this->container->singleton(Session::class, static fn (Container $c): Session => new Session(
            $c->make(Config::class),
            $c->make(Paths::class),
            $c->make(Logger::class)
        ));
        $this->container->singleton(Csrf::class, static fn (Container $c): Csrf => new Csrf($c->make(Session::class)));
        $this->container->singleton(Flash::class, static fn (Container $c): Flash => new Flash($c->make(Session::class)));
        $this->container->singleton(RateLimiter::class, static fn (Container $c): RateLimiter => new RateLimiter(
            $c->make(Database::class),
            $c->make(Config::class),
            $c->make(Logger::class)
        ));
        $this->container->singleton(AuditLogger::class, static fn (Container $c): AuditLogger => new AuditLogger(
            $c->make(Database::class),
            $c->make(Logger::class)
        ));
        $this->container->singleton(Auth::class, static fn (Container $c): Auth => new Auth(
            $c->make(Session::class),
            $c->make(UserRepository::class),
            $c->make(RateLimiter::class),
            $c->make(AuditLogger::class),
            $c->make(Config::class)
        ));
        $this->container->singleton(Uploader::class, static fn (Container $c): Uploader => new Uploader(
            $c->make(Config::class),
            $c->make(Paths::class)
        ));

        $this->container->singleton(UserRepository::class, static fn (Container $c): UserRepository => new UserRepository($c->make(Database::class)));
        $this->container->singleton(ArticleRepository::class, static fn (Container $c): ArticleRepository => new ArticleRepository($c->make(Database::class)));
        $this->container->singleton(ShopRepository::class, static fn (Container $c): ShopRepository => new ShopRepository($c->make(Database::class)));
        $this->container->singleton(ImageRepository::class, static fn (Container $c): ImageRepository => new ImageRepository($c->make(Database::class)));
        $this->container->singleton(AdRepository::class, static fn (Container $c): AdRepository => new AdRepository($c->make(Database::class)));
        $this->container->singleton(ConsentRepository::class, static fn (Container $c): ConsentRepository => new ConsentRepository($c->make(Database::class)));
        $this->container->singleton(AuditRepository::class, static fn (Container $c): AuditRepository => new AuditRepository($c->make(Database::class)));
        $this->container->singleton(SiteMapService::class, static fn (Container $c): SiteMapService => new SiteMapService(
            $c->make(ArticleRepository::class),
            $c->make(ShopRepository::class),
            $c->make(SiteContext::class),
            $c->make(Config::class)
        ));
        $this->container->singleton(ConsentService::class, static fn (Container $c): ConsentService => new ConsentService(
            $c->make(ConsentRepository::class),
            $c->make(Config::class),
            $c->make(Request::class)
        ));
        $this->container->singleton(PageRegistry::class, static fn (Container $c): PageRegistry => new PageRegistry(
            $c->make(Config::class),
            $c->make(SiteContext::class)
        ));
    }

    private function buildRouter(): Router
    {
        $router = new Router();
        $routes = require $this->privateRoot . '/routes/web.php';
        $routes($router);

        return $router;
    }
}
