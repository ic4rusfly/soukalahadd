<?php

declare(strict_types=1);

namespace SoukAlAhad\Support;

use SoukAlAhad\Http\HttpException;
use SoukAlAhad\Repositories\UserRepository;

/**
 * Admin authentication, login throttling and the current signed-in user.
 */
final class Auth
{
    private ?array $user = null;
    private bool $resolved = false;

    public function __construct(
        private Session $session,
        private UserRepository $users,
        private RateLimiter $limiter,
        private AuditLogger $audit,
        private Config $config
    ) {
    }

    public function user(): ?array
    {
        if ($this->resolved) {
            return $this->user;
        }

        $this->resolved = true;
        $id = $this->session->get('user_id');
        if (!is_int($id) && !(is_string($id) && ctype_digit($id))) {
            return null;
        }

        $user = $this->users->findActive((int) $id);
        $this->user = $user;

        if ($user === null) {
            $this->session->forget('user_id');
        }

        return $this->user;
    }

    public function check(): bool
    {
        return $this->user() !== null;
    }

    public function id(): ?int
    {
        $user = $this->user();

        return $user === null ? null : (int) $user['id'];
    }

    /**
     * @param array<string, mixed> $request
     * @return array{ok: bool, error?: string, user?: array<string, mixed>}
     */
    public function attempt(string $email, string $password, array $request = []): array
    {
        $email = strtolower(trim($email));

        if ($email === '' || $password === '') {
            return ['ok' => false, 'error' => 'Enter your email address and password.'];
        }

        if ($this->limiter->isBlocked($email)) {
            $seconds = $this->limiter->secondsUntilReset($email);

            return [
                'ok' => false,
                'error' => sprintf('Too many failed attempts. Try again in %d minute(s).', (int) ceil($seconds / 60)),
            ];
        }

        $user = $this->users->findByEmail($email);

        if ($user === null || !$this->users->verifyPassword($user, $password)) {
            $this->limiter->recordFailure($email, $request);
            $this->audit->record('login.failed', 'user', $user === null ? null : (int) $user['id'], 'Failed sign-in for ' . $email, $request);

            return ['ok' => false, 'error' => 'Those details did not match an account.'];
        }

        if ((int) $user['is_active'] !== 1) {
            $this->audit->record('login.blocked', 'user', (int) $user['id'], 'Inactive account sign-in attempt', $request);

            return ['ok' => false, 'error' => 'That account is not active.'];
        }

        $this->limiter->clear($email);
        $this->login($user);
        $this->audit->record('login.success', 'user', (int) $user['id'], 'Signed in as ' . $email, $request);
        $this->users->touchLogin((int) $user['id']);

        return ['ok' => true, 'user' => $user];
    }

    private function login(array $user): void
    {
        $this->session->regenerate();
        $this->session->forget('expired');
        $this->session->put('user_id', (int) $user['id']);
        $this->session->put('logged_in_at', time());
        $this->user = $user;
        $this->resolved = true;
    }

    /**
     * @param array<string, mixed> $request
     */
    public function logout(array $request = []): void
    {
        if ($this->check()) {
            $this->audit->record('logout', 'user', $this->id(), 'Signed out', $request);
        }
        $this->session->destroy();
        $this->user = null;
        $this->resolved = false;
    }

    /** @return array<string, mixed> */
    public function requireLogin(): array
    {
        $user = $this->user();

        if ($user === null) {
            if ($this->session->get('expired') === true) {
                throw HttpException::unauthorized('Your session expired. Please sign in again.');
            }
            throw HttpException::unauthorized();
        }

        return $user;
    }

    public function hash(string $password): string
    {
        $algorithm = strtoupper($this->config->string('security.password_algorithm', 'auto'));
        if ($algorithm !== 'AUTO' && defined('PASSWORD_' . $algorithm)) {
            return password_hash($password, constant('PASSWORD_' . $algorithm));
        }

        if (defined('PASSWORD_ARGON2ID')) {
            return password_hash($password, PASSWORD_ARGON2ID);
        }

        if (defined('PASSWORD_BCRYPT')) {
            return password_hash($password, PASSWORD_BCRYPT);
        }

        return password_hash($password, PASSWORD_DEFAULT);
    }
}
