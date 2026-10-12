<?php

declare(strict_types=1);

namespace SoukAlAhad\Services;

use SoukAlAhad\Http\Request;
use SoukAlAhad\Repositories\ConsentRepository;
use SoukAlAhad\Support\Config;

/**
 * First-party privacy-choice handling.
 *
 * The visitor-facing cookie is the source of truth for the notice; the private
 * table only keeps a short retention record so the cleanup job has something to
 * expire. No advertising or analytics consent is ever stored.
 */
final class ConsentService
{
    public function __construct(
        private ConsentRepository $repository,
        private Config $config,
        private Request $request
    ) {
    }

    public function cookieName(): string
    {
        return $this->config->string('privacy.consent_cookie', 'souk_privacy_choice');
    }

    public function currentChoice(): ?string
    {
        $value = $this->request->cookie($this->cookieName());

        return $value === 'essential' ? 'essential' : null;
    }

    /**
     * Stores the choice in a first-party cookie and records its expiry.
     */
    public function rememberEssential(): void
    {
        $days = max(1, $this->config->int('privacy.consent_retention_days', 365));
        $expires = time() + ($days * 86400);

        setcookie($this->cookieName(), 'essential', [
            'expires' => $expires,
            'path' => '/',
            'domain' => '',
            'secure' => $this->request->isSecure(),
            'httponly' => false,
            'samesite' => 'Lax',
        ]);

        $this->repository->create([
            'choice' => 'essential',
            'locale' => $this->request->string('lang') !== '' ? $this->request->string('lang') : null,
            'ip_hash' => hash('sha256', $this->request->ip()),
            'user_agent_hash' => hash('sha256', $this->request->userAgent()),
            'expires_at' => gmdate('Y-m-d H:i:s', $expires),
        ]);
    }

    public function pruneExpired(): int
    {
        $days = max(1, $this->config->int('privacy.consent_log_retention_days', 180));

        return $this->repository->prune(gmdate('Y-m-d H:i:s', time() - ($days * 86400)));
    }
}
