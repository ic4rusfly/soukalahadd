<?php

declare(strict_types=1);

/**
 * Public and admin routes.
 *
 * Everything except static assets and uploaded images arrives here through the
 * small front controller in public/index.php.
 *
 * Specific routes are registered before the catch-all page route so that
 * /sitemap.xml, /robots.txt, /ads.txt and /admin/ are never mistaken for a
 * guide page address.
 */
return static function (SoukAlAhad\Http\Router $router): void {
    // Search and advertising disclosure
    $router->get('/sitemap.xml', [SoukAlAhad\Controllers\SeoController::class, 'sitemap']);
    $router->get('/robots.txt', [SoukAlAhad\Controllers\SeoController::class, 'robots']);
    $router->get('/ads.txt', [SoukAlAhad\Controllers\SeoController::class, 'ads']);

    // First-party API
    $router->match(['GET', 'POST'], '/api/consent', [SoukAlAhad\Controllers\ApiController::class, 'consent']);
    $router->get('/api/shops', [SoukAlAhad\Controllers\ApiController::class, 'shops']);
    $router->get('/api/health', [SoukAlAhad\Controllers\ApiController::class, 'health']);

    // Admin — reached by typing /admin/ directly; never linked from the site.
    $router->get('/admin', [SoukAlAhad\Controllers\Admin\DashboardController::class, 'index']);
    $router->get('/admin/', [SoukAlAhad\Controllers\Admin\DashboardController::class, 'index']);
    $router->get('/admin/login', [SoukAlAhad\Controllers\Admin\AuthController::class, 'showLogin']);
    $router->post('/admin/login', [SoukAlAhad\Controllers\Admin\AuthController::class, 'login']);
    $router->post('/admin/logout', [SoukAlAhad\Controllers\Admin\AuthController::class, 'logout']);

    $router->get('/admin/articles', [SoukAlAhad\Controllers\Admin\ArticleController::class, 'index']);
    $router->get('/admin/articles/new', [SoukAlAhad\Controllers\Admin\ArticleController::class, 'create']);
    $router->post('/admin/articles', [SoukAlAhad\Controllers\Admin\ArticleController::class, 'store']);
    $router->get('/admin/articles/{id}/edit', [SoukAlAhad\Controllers\Admin\ArticleController::class, 'edit']);
    $router->post('/admin/articles/{id}', [SoukAlAhad\Controllers\Admin\ArticleController::class, 'update']);
    $router->post('/admin/articles/{id}/delete', [SoukAlAhad\Controllers\Admin\ArticleController::class, 'destroy']);

    $router->get('/admin/shops', [SoukAlAhad\Controllers\Admin\ShopController::class, 'index']);
    $router->get('/admin/shops/new', [SoukAlAhad\Controllers\Admin\ShopController::class, 'create']);
    $router->post('/admin/shops', [SoukAlAhad\Controllers\Admin\ShopController::class, 'store']);
    $router->get('/admin/shops/{id}/edit', [SoukAlAhad\Controllers\Admin\ShopController::class, 'edit']);
    $router->post('/admin/shops/{id}', [SoukAlAhad\Controllers\Admin\ShopController::class, 'update']);
    $router->post('/admin/shops/{id}/delete', [SoukAlAhad\Controllers\Admin\ShopController::class, 'destroy']);

    $router->get('/admin/images', [SoukAlAhad\Controllers\Admin\ImageController::class, 'index']);
    $router->post('/admin/images', [SoukAlAhad\Controllers\Admin\ImageController::class, 'store']);
    $router->post('/admin/images/{id}', [SoukAlAhad\Controllers\Admin\ImageController::class, 'update']);
    $router->post('/admin/images/{id}/delete', [SoukAlAhad\Controllers\Admin\ImageController::class, 'destroy']);

    $router->get('/admin/ads', [SoukAlAhad\Controllers\Admin\AdController::class, 'index']);
    $router->post('/admin/ads/{id}', [SoukAlAhad\Controllers\Admin\AdController::class, 'update']);

    $router->get('/admin/audit', [SoukAlAhad\Controllers\Admin\AuditController::class, 'index']);
    $router->post('/admin/audit/cleanup', [SoukAlAhad\Controllers\Admin\AuditController::class, 'cleanup']);

    // Public pages — registered last so nothing shadows them.
    $router->get('/', [SoukAlAhad\Controllers\PageController::class, 'home']);
    $router->get('/{slug}', [SoukAlAhad\Controllers\PageController::class, 'show']);
};
