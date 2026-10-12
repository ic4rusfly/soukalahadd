<?php

declare(strict_types=1);

namespace SoukAlAhad\Controllers\Admin;

use SoukAlAhad\Http\Request;
use SoukAlAhad\Http\Response;
use SoukAlAhad\Repositories\AdRepository;
use SoukAlAhad\Support\AuditLogger;
use SoukAlAhad\Support\Auth;
use SoukAlAhad\Support\Config;
use SoukAlAhad\Support\Csrf;
use SoukAlAhad\Support\Flash;
use SoukAlAhad\Support\SiteContext;
use SoukAlAhad\Support\View;

/**
 * Ad placements.
 *
 * Placements are created inactive and only activated once a publisher record
 * exists, so no empty advertising slot is ever rendered.
 */
final class AdController extends BaseAdminController
{
    public function __construct(
        View $view,
        Auth $auth,
        Csrf $csrf,
        Flash $flash,
        AuditLogger $audit,
        Config $config,
        SiteContext $site,
        private AdRepository $ads
    ) {
        parent::__construct($view, $auth, $csrf, $flash, $audit, $config, $site);
    }

    public function index(Request $request): Response
    {
        $this->user($request);

        return $this->render('ads/index', [
            'placements' => $this->ads->all(),
            'publisherId' => trim($this->config->string('ads.publisher_id')),
        ]);
    }

    public function update(Request $request, string $id): Response
    {
        $this->user($request);
        $this->verifyToken($request);

        $placement = $this->ads->find((int) $id);
        if ($placement === null) {
            return $this->redirect('/admin/ads');
        }

        $this->ads->update((int) $id, [
            'is_active' => $request->string('is_active') === '1' ? 1 : 0,
            'label' => $request->string('label'),
            'network' => $request->string('network'),
            'notes' => $request->string('notes'),
        ]);

        $this->audit->record('ad.updated', 'ad_placement', (int) $id, 'Updated placement ' . (string) $placement['slot'], $this->context($request));
        $this->flash->success('Placement saved.');

        return $this->redirect('/admin/ads');
    }
}
