<?php

declare(strict_types=1);

namespace SoukAlAhad\Controllers\Admin;

use SoukAlAhad\Http\Request;
use SoukAlAhad\Http\Response;
use SoukAlAhad\Support\AuditLogger;
use SoukAlAhad\Support\Auth;
use SoukAlAhad\Support\Config;
use SoukAlAhad\Support\Csrf;
use SoukAlAhad\Support\Flash;
use SoukAlAhad\Support\SiteContext;
use SoukAlAhad\Support\View;

/**
 * Shared behaviour for every admin screen.
 */
abstract class BaseAdminController
{
    public function __construct(
        protected View $view,
        protected Auth $auth,
        protected Csrf $csrf,
        protected Flash $flash,
        protected AuditLogger $audit,
        protected Config $config,
        protected SiteContext $site
    ) {
    }

    /** @return array<string, mixed> */
    protected function user(Request $request): array
    {
        return $this->auth->requireLogin();
    }

    /** @param array<string, mixed> $data */
    protected function render(string $template, array $data = []): Response
    {
        $data += [
            'csrf' => $this->csrf,
            'flash' => $this->flash,
            'auth' => $this->auth,
            'site' => $this->site,
            'config' => $this->config,
            'adminTitle' => 'Souk El Had admin',
        ];

        return Response::create($this->view->render('admin/' . $template, $data), 200, [
            'Cache-Control' => 'no-store, max-age=0',
        ]);
    }

    /**
     * @param array<string, mixed> $body
     * @return array<string, mixed>
     */
    protected function context(Request $request, array $body = []): array
    {
        return [
            'user_id' => $this->auth->id(),
            'ip' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ];
    }

    protected function redirect(string $path): Response
    {
        return Response::create('', 302, ['Location' => $path]);
    }

    /** @param array<string, mixed> $body */
    protected function verifyToken(Request $request): void
    {
        $this->csrf->check($request->body());
    }

    protected function localeList(): array
    {
        return $this->config->list('app.locales', ['en', 'fr', 'ar', 'es', 'de', 'it']);
    }
}
