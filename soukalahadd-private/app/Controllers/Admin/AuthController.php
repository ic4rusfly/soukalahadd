<?php

declare(strict_types=1);

namespace SoukAlAhad\Controllers\Admin;

use SoukAlAhad\Http\Request;
use SoukAlAhad\Http\Response;

/**
 * Admin sign in and sign out.
 *
 * The address is not linked from anywhere on the public site; it is reached by
 * typing /admin/ directly.
 */
final class AuthController extends BaseAdminController
{
    public function showLogin(Request $request): Response
    {
        if ($this->auth->check()) {
            return $this->redirect('/admin/');
        }

        return $this->render('login', [
            'email' => '',
            'error' => null,
        ]);
    }

    public function login(Request $request): Response
    {
        if ($this->config->bool('security.https_only', true) && !$request->isSecure()) {
            return $this->render('login', [
                'email' => $request->string('email'),
                'error' => 'Sign-in is only available over HTTPS.',
            ]);
        }

        $result = $this->auth->attempt(
            $request->string('email'),
            (string) $request->input('password', ''),
            $this->context($request)
        );

        if ($result['ok'] !== true) {
            return $this->render('login', [
                'email' => $request->string('email'),
                'error' => (string) ($result['error'] ?? 'Sign-in failed.'),
            ]);
        }

        $this->flash->success('You are signed in.');

        return $this->redirect('/admin/');
    }

    public function logout(Request $request): Response
    {
        $this->verifyToken($request);
        $this->auth->logout($this->context($request));
        $this->flash->success('You are signed out.');

        return $this->redirect('/admin/login');
    }
}
