<?php

declare(strict_types=1);

namespace SoukAlAhad\Controllers\Admin;

use SoukAlAhad\Http\Request;
use SoukAlAhad\Http\Response;
use SoukAlAhad\Repositories\AuditRepository;
use SoukAlAhad\Services\RetentionService;
use SoukAlAhad\Support\AuditLogger;
use SoukAlAhad\Support\Auth;
use SoukAlAhad\Support\Config;
use SoukAlAhad\Support\Csrf;
use SoukAlAhad\Support\Flash;
use SoukAlAhad\Support\SiteContext;
use SoukAlAhad\Support\View;

/**
 * Audit log and the retention cleanup job.
 */
final class AuditController extends BaseAdminController
{
    public function __construct(
        View $view,
        Auth $auth,
        Csrf $csrf,
        Flash $flash,
        AuditLogger $audit,
        Config $config,
        SiteContext $site,
        private AuditRepository $repository,
        private RetentionService $retention
    ) {
        parent::__construct($view, $auth, $csrf, $flash, $audit, $config, $site);
    }

    public function index(Request $request): Response
    {
        $this->user($request);

        return $this->render('audit/index', [
            'entries' => $this->repository->recent(200),
            'total' => $this->repository->count(),
        ]);
    }

    public function cleanup(Request $request): Response
    {
        $this->user($request);
        $this->verifyToken($request);

        $result = $this->retention->run();
        $this->audit->record('retention.cleanup', 'system', null, 'Retention cleanup ran', $this->context($request));
        $this->flash->success(sprintf(
            'Cleanup finished: %d audit rows, %d consent rows and %d login attempts removed.',
            $result['audit_log'],
            $result['consents'],
            $result['login_attempts']
        ));

        return $this->redirect('/admin/audit');
    }
}
