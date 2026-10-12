<?php

declare(strict_types=1);

namespace SoukAlAhad\Support;

use SoukAlAhad\Http\Request;

/**
 * Locale and canonical-address resolution for the public site.
 */
final class SiteContext
{
    public const LANG_COOKIE = 'souk_lang';

    /** @var array<string, string> */
    private array $locales;

    private string $locale;
    private string $baseUrl;

    public function __construct(
        private Config $config,
        private Request $request
    ) {
        $this->locales = $this->buildLocaleMap();
        $this->locale = $this->resolveLocale();
        $this->baseUrl = $this->resolveBaseUrl();
    }

    public function locale(): string
    {
        return $this->locale;
    }

    public function isRtl(): bool
    {
        return $this->locale === 'ar';
    }

    public function dir(): string
    {
        return $this->isRtl() ? 'rtl' : 'ltr';
    }

    /** Language tag used on the html element, matching the original pages. */
    public function htmlLang(?string $locale = null): string
    {
        return $locale ?? $this->locale;
    }

    /** Regional tag used for Open Graph, matching the original og:locale values. */
    public function ogLocale(?string $locale = null): string
    {
        $locale = $locale ?? $this->locale;

        return match ($locale) {
            'en' => 'en_GB',
            'fr' => 'fr_MA',
            'ar' => 'ar_MA',
            'es' => 'es_ES',
            'de' => 'de_DE',
            'it' => 'it_IT',
            default => $locale,
        };
    }

    public function htmlLangFor(string $locale): string
    {
        return $this->htmlLang($locale);
    }

    /** @return list<string> */
    public function locales(): array
    {
        return array_values($this->locales);
    }

    /** @return array<string, string> */
    public function localeMap(): array
    {
        return $this->locales;
    }

    public function localeLabel(string $locale): string
    {
        $labels = [
            'en' => 'English',
            'fr' => 'Français',
            'ar' => 'العربية',
            'es' => 'Español',
            'de' => 'Deutsch',
            'it' => 'Italiano',
        ];

        return $labels[$locale] ?? strtoupper($locale);
    }

    /** Native label used in the language selector. */
    public function localeShortLabel(string $locale): string
    {
        return match ($locale) {
            'ar' => 'عربي',
            default => strtoupper($locale),
        };
    }

    public function baseUrl(): string
    {
        return $this->baseUrl;
    }

    /** Absolute URL for a site path. */
    public function absolute(string $path = '/'): string
    {
        return rtrim($this->baseUrl, '/') . '/' . ltrim($path, '/');
    }

    /** Persists an explicit visitor language choice in a first-party cookie. */
    public function rememberLocale(string $locale): void
    {
        if (!isset($this->locales[$locale])) {
            return;
        }

        setcookie(self::LANG_COOKIE, $locale, [
            'expires' => time() + 31536000,
            'path' => '/',
            'domain' => '',
            'secure' => $this->request->isSecure(),
            'httponly' => false,
            'samesite' => 'Lax',
        ]);
    }

    /** @return array<string, string> */
    private function buildLocaleMap(): array
    {
        $locales = $this->config->list('app.locales', ['en', 'fr', 'ar', 'es', 'de', 'it']);
        $map = [];
        foreach ($locales as $locale) {
            if (preg_match('/^[a-z]{2}$/', $locale) === 1) {
                $map[$locale] = $locale;
            }
        }

        if ($map === []) {
            $map = ['en' => 'en'];
        }

        return $map;
    }

    private function resolveLocale(): string
    {
        $requested = $this->request->string('lang');
        if ($requested !== '' && isset($this->locales[$requested])) {
            $this->rememberLocale($requested);

            return $requested;
        }

        $cookie = $this->request->cookie(self::LANG_COOKIE);
        if ($cookie !== null && isset($this->locales[$cookie])) {
            return $cookie;
        }

        $header = $this->request->header('Accept-Language');
        if ($header !== '') {
            $preferred = $this->fromAcceptLanguage($header);
            if ($preferred !== null) {
                return $preferred;
            }
        }

        $default = $this->config->string('app.default_locale', 'en');

        return isset($this->locales[$default]) ? $default : array_key_first($this->locales);
    }

    private function fromAcceptLanguage(string $header): ?string
    {
        $parts = explode(',', $header);
        $ranked = [];
        foreach ($parts as $index => $part) {
            $chunks = explode(';', trim($part));
            $tag = strtolower(trim($chunks[0]));
            if ($tag === '') {
                continue;
            }
            $quality = 1.0;
            if (isset($chunks[1]) && preg_match('/q=([0-9.]+)/', $chunks[1], $matches) === 1) {
                $quality = (float) $matches[1];
            }
            $ranked[] = [$quality, -$index, $tag];
        }

        usort($ranked, static fn (array $a, array $b): int => [$b[0], $b[1]] <=> [$a[0], $a[1]]);

        foreach ($ranked as [, , $tag]) {
            $primary = explode('-', $tag)[0];
            if (isset($this->locales[$primary])) {
                return $primary;
            }
        }

        return null;
    }

    private function resolveBaseUrl(): string
    {
        $configured = trim($this->config->string('app.base_url'));
        if ($configured !== '') {
            return $this->validateConfiguredUrl($configured);
        }

        $host = $this->request->server('SERVER_NAME');
        if ($host === '' ) {
            $host = $this->request->server('HTTP_HOST');
        }

        if ($host === '' || (filter_var($host, FILTER_VALIDATE_DOMAIN, FILTER_FLAG_HOSTNAME) === false && filter_var($host, FILTER_VALIDATE_IP) === false)) {
            return '';
        }

        $scheme = $this->request->isSecure() ? 'https' : 'http';
        $port = (int) $this->request->server('SERVER_PORT', $this->request->isSecure() ? '443' : '80');
        $portSuffix = (($this->request->isSecure() && $port !== 443) || (!$this->request->isSecure() && $port !== 80))
            ? ':' . $port
            : '';

        return $scheme . '://' . $host . $portSuffix;
    }

    private function validateConfiguredUrl(string $url): string
    {
        $parts = parse_url($url);
        if (
            !is_array($parts)
            || !in_array(strtolower((string) ($parts['scheme'] ?? '')), ['http', 'https'], true)
            || empty($parts['host'])
            || isset($parts['user'])
            || isset($parts['pass'])
            || isset($parts['query'])
            || isset($parts['fragment'])
        ) {
            throw new \RuntimeException('app.base_url must be a public http or https URL without credentials, query or fragment.');
        }

        return rtrim($url, '/');
    }
}
