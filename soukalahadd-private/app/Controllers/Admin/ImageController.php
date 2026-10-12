<?php

declare(strict_types=1);

namespace SoukAlAhad\Controllers\Admin;

use SoukAlAhad\Http\Request;
use SoukAlAhad\Http\Response;
use SoukAlAhad\Repositories\ImageRepository;
use SoukAlAhad\Support\AuditLogger;
use SoukAlAhad\Support\Auth;
use SoukAlAhad\Support\Config;
use SoukAlAhad\Support\Csrf;
use SoukAlAhad\Support\Flash;
use SoukAlAhad\Support\SiteContext;
use SoukAlAhad\Support\Uploader;
use SoukAlAhad\Support\View;

/**
 * Image library: upload, credit and delete.
 *
 * Files are written to the public uploads folder so the web server can serve
 * them directly; the folder blocks PHP execution.
 */
final class ImageController extends BaseAdminController
{
    public function __construct(
        View $view,
        Auth $auth,
        Csrf $csrf,
        Flash $flash,
        AuditLogger $audit,
        Config $config,
        SiteContext $site,
        private ImageRepository $images,
        private Uploader $uploader
    ) {
        parent::__construct($view, $auth, $csrf, $flash, $audit, $config, $site);
    }

    public function index(Request $request): Response
    {
        $this->user($request);

        return $this->render('images/index', [
            'images' => $this->images->all(),
            'uploader' => $this->uploader,
        ]);
    }

    public function store(Request $request): Response
    {
        $this->user($request);
        $this->verifyToken($request);

        $files = $request->body()['image'] ?? ($_FILES['image'] ?? null);
        $file = is_array($files) ? $files : ($_FILES['image'] ?? null);

        if (!is_array($file)) {
            $this->flash->error('Choose an image to upload.');

            return $this->redirect('/admin/images');
        }

        try {
            $stored = $this->uploader->store($file);
        } catch (\SoukAlAhad\Http\HttpException $exception) {
            $this->flash->error($exception->getMessage());

            return $this->redirect('/admin/images');
        }

        $id = $this->images->create([
            'filename' => $stored['filename'],
            'original_name' => $stored['original_name'],
            'mime_type' => $stored['mime_type'],
            'byte_size' => $stored['byte_size'],
            'width' => $stored['width'],
            'height' => $stored['height'],
            'alt_text' => $request->string('alt_text'),
            'credit' => $request->string('credit'),
            'license' => $request->string('license'),
            'license_url' => $request->string('license_url'),
            'uploaded_by' => $this->auth->id(),
        ]);

        $this->audit->record('image.uploaded', 'image', $id, 'Uploaded ' . $stored['filename'], $this->context($request));
        $this->flash->success('Image uploaded.');

        return $this->redirect('/admin/images');
    }

    public function update(Request $request, string $id): Response
    {
        $this->user($request);
        $this->verifyToken($request);

        $image = $this->images->find((int) $id);
        if ($image === null) {
            return $this->redirect('/admin/images');
        }

        $this->images->update((int) $id, [
            'alt_text' => $request->string('alt_text'),
            'credit' => $request->string('credit'),
            'license' => $request->string('license'),
            'license_url' => $request->string('license_url'),
        ]);

        $this->audit->record('image.updated', 'image', (int) $id, 'Updated credits for ' . (string) $image['filename'], $this->context($request));
        $this->flash->success('Image credits saved.');

        return $this->redirect('/admin/images');
    }

    public function destroy(Request $request, string $id): Response
    {
        $this->user($request);
        $this->verifyToken($request);

        $image = $this->images->find((int) $id);
        if ($image === null) {
            return $this->redirect('/admin/images');
        }

        $this->uploader->delete((string) $image['filename']);
        $this->images->delete((int) $id);

        $this->audit->record('image.deleted', 'image', (int) $id, 'Deleted ' . (string) $image['filename'], $this->context($request));
        $this->flash->success('Image deleted.');

        return $this->redirect('/admin/images');
    }
}
