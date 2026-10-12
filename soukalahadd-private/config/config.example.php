<?php

declare(strict_types=1);

/**
 * Example configuration for the private Souk El Had application.
 *
 * Copy this file to `config.php` (same folder) and edit the values.
 * `config.php` is ignored by Git and must never be uploaded to public_html.
 *
 * Every value below has a working default except the database credentials,
 * which you create in cPanel (MySQL Databases) before running the migrations.
 */
return [
    'app' => [
        'name' => 'Souk El Had Visitor Guide',
        // 'production' hides error details; 'local' shows them for debugging.
        'env' => 'production',
        'debug' => false,
        // Optional canonical public address, e.g. 'https://example.com'.
        // Leave empty to derive the address from the incoming request.
        'base_url' => '',
        // Supported visitor languages. 'ar' is rendered right-to-left.
        'locales' => ['en', 'fr', 'ar', 'es', 'de', 'it'],
        'default_locale' => 'en',
        'timezone' => 'Africa/Casablanca',
        // Cache lifetime for the rendered sitemap and robots responses.
        'seo_cache_seconds' => 3600,
    ],

    'database' => [
        // 'mysql' is the production driver. 'sqlite' exists only for local testing.
        'driver' => 'mysql',
        'host' => 'localhost',
        'port' => 3306,
        'name' => 'cpanel_souk',
        'user' => 'cpanel_souk',
        'password' => '',
        'charset' => 'utf8mb4',
        // Only used when driver is 'sqlite'.
        'sqlite_path' => __DIR__ . '/../storage/souk.sqlite',
    ],

    'security' => [
        'session_name' => 'soukadmin',
        // Idle timeout for an admin session, in seconds.
        'session_idle_timeout' => 1800,
        // Login throttling: this many failed attempts inside the window locks the account.
        'login_max_attempts' => 5,
        'login_window_seconds' => 900,
        // 'auto' picks the strongest algorithm this PHP build supports.
        'password_algorithm' => 'auto',
        // Reject admin logins that arrive over plain HTTP.
        'https_only' => true,
        // Regenerate the session id when the privilege level changes.
        'regenerate_session_on_login' => true,
    ],

    'privacy' => [
        'consent_cookie' => 'souk_privacy_choice',
        'consent_retention_days' => 365,
        // Housekeeping windows for the private storage tables.
        'audit_retention_days' => 365,
        'consent_log_retention_days' => 180,
        'login_attempt_retention_days' => 30,
    ],

    'uploads' => [
        // Absolute path to the public uploads folder. Leave empty to detect it:
        // the app looks for ../public_html/uploads and ../public/uploads first,
        // then falls back to a private storage folder.
        'directory' => '',
        'max_bytes' => 5242880,
        'allowed_mime' => ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'],
        // Public URL prefix for uploaded files.
        'url_prefix' => '/uploads/',
    ],

    'shops' => [
        // A shop may only be published when it has a current HTTPS source,
        // an explicit permission record and a verification inside this window.
        'verification_window_days' => 365,
        'source_window_days' => 365,
        // Never publish a shop without all three; the admin form enforces this.
        'require_permission' => true,
    ],

    'ads' => [
        // Leave empty until an ads publisher record is supplied.
        // Without it, /ads.txt is served without a publisher line.
        'publisher_id' => '',
    ],

    'logging' => [
        // Absolute path to a writable log directory. Empty means storage/logs.
        'directory' => '',
    ],
];
