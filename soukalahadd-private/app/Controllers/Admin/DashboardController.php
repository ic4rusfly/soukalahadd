<?php

declare(strict_types=1);

namespace SoukAlAhad\Controllers\Admin;

use SoukAlAhad\Http\Request;
use SoukAlAhad\Http\Response;
use SoukAlAhad\Repositories\AdRepository;
use SoukAlAhad\Repositories\ArticleRepository;
use SoukAlAhad\Repositories\AuditRepository;
use SoukAlAhad\Repositories\ImageRepository;
use SoukAlAhad\Repositories\ShopRepository;
use SoukAlAhad\Support\AuditLogger;
use SoukAlAhad\Support\Auth;
use SoukAlAhad\Support\Config;
use SoukAlAhad\Support\Csrf;
use SoukAlAhad\Support\Flash;
use SoukAlAhad\Support\SiteContext;
use SoukAlAhad\Support\View;

final class DashboardController extends BaseAdminController
{
    public function __construct(
        View $view,
        Auth $auth,
        Csrf $csrf,
        Flash $flash,
        AuditLogger $audit,
        Config $config,
        SiteContext $site,
        private ArticleRepository $articles,
        private ShopRepository $shops,
        private ImageRepository $images,
        private AdRepository $ads,
        private AuditRepository $auditLog
    ) {
        parent::__construct($view, $auth, $csrf, $flash, $audit, $config, $site);
    }

    public function index(Request $request): Response
    {
        $this->user($request);

        return $this->render('dashboard', [
            'articles' => $this->articles->all(),
            'shops' => $this->shops->all(),
            'images' => $this->images->all(),
            'ads' => $this->ads->all(),
            'audit' => $this->auditLog->recent(12),
        ]);
    }
}
