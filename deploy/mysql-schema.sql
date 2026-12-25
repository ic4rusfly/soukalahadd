-- =====================================================================
-- Souk El Had (soukelahad.com) — MySQL schema for cPanel / phpMyAdmin.
--
-- Import: cPanel → phpMyAdmin → select your database → Import → this file.
-- (CREATE TABLE IF NOT EXISTS: safe to re-import.)
-- Charset: utf8mb4 so Arabic and all 15 site languages store correctly.
-- =====================================================================
SET NAMES utf8mb4;

-- Saved walking itineraries (POST /api/itineraries)
CREATE TABLE IF NOT EXISTS itineraries (
  id          VARCHAR(32)  NOT NULL PRIMARY KEY,
  created_at  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  lang        VARCHAR(8)   NOT NULL DEFAULT 'en',
  from_lat    DOUBLE       NOT NULL,
  from_lon    DOUBLE       NOT NULL,
  to_lat      DOUBLE       NOT NULL,
  to_lon      DOUBLE       NOT NULL,
  from_label  VARCHAR(255) NULL,
  to_label    VARCHAR(255) NULL,
  distance    INT          NULL,
  duration    INT          NULL,
  steps       JSON         NOT NULL,
  INDEX itineraries_created_idx (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Visitor point-of-interest suggestions (future feature)
CREATE TABLE IF NOT EXISTS poi_suggestions (
  id          BIGINT       NOT NULL AUTO_INCREMENT PRIMARY KEY,
  created_at  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  osm_id      VARCHAR(64)  NULL,
  lat         DOUBLE       NOT NULL,
  lon         DOUBLE       NOT NULL,
  cat         VARCHAR(64)  NULL,
  name        VARCHAR(255) NULL,
  note        TEXT         NULL,
  status      VARCHAR(16)  NOT NULL DEFAULT 'pending'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Admin accounts (scrypt hashes — never plaintext)
CREATE TABLE IF NOT EXISTS admin_users (
  id            CHAR(36)     NOT NULL PRIMARY KEY,
  email         VARCHAR(255) NOT NULL UNIQUE,
  name          VARCHAR(255) NULL,
  role          VARCHAR(16)  NOT NULL DEFAULT 'editor',
  password_hash VARCHAR(255) NOT NULL,
  created_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_login_at DATETIME     NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Admin sessions (token = sha256 of the session cookie value)
CREATE TABLE IF NOT EXISTS admin_sessions (
  token_hash CHAR(64) NOT NULL PRIMARY KEY,
  user_id    CHAR(36) NOT NULL,
  expires_at DATETIME NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX admin_sessions_user_idx (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Publications (news / history / culture posts) — JSON i18n fields
CREATE TABLE IF NOT EXISTS publications (
  id           CHAR(36)      NOT NULL PRIMARY KEY,
  slug         VARCHAR(255)  NOT NULL UNIQUE,
  category     VARCHAR(64)   NOT NULL DEFAULT 'news',
  cover_image  VARCHAR(500)  NULL,
  cover_credit VARCHAR(255)  NULL,
  status       VARCHAR(16)   NOT NULL DEFAULT 'draft',
  author       VARCHAR(255)  NULL,
  published_at DATETIME      NULL,
  created_at   DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  title        JSON          NOT NULL,
  excerpt      JSON          NULL,
  body_md      JSON          NULL,
  INDEX publications_status_idx (status, published_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Newsletter subscribers (mailing stays scaffold-only until a provider is set)
CREATE TABLE IF NOT EXISTS subscribers (
  email      VARCHAR(255) NOT NULL PRIMARY KEY,
  lang       VARCHAR(8)   NULL DEFAULT 'en',
  confirmed  TINYINT(1)   NOT NULL DEFAULT 0,
  created_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Privacy-friendly, cookieless visit analytics (no PII)
CREATE TABLE IF NOT EXISTS visits (
  at      DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  path    VARCHAR(300) NOT NULL,
  ref     VARCHAR(300) NULL,
  lang    VARCHAR(8)   NULL,
  source  VARCHAR(32)  NULL,
  device  VARCHAR(16)  NULL,
  country VARCHAR(8)   NULL,
  ua      VARCHAR(255) NULL,
  screen  VARCHAR(16)  NULL,
  INDEX visits_at_idx (at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Admin panel settings (GA4 id, mail provider, …)
CREATE TABLE IF NOT EXISTS app_settings (
  `key`   VARCHAR(64) NOT NULL PRIMARY KEY,
  `value` JSON        NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Contact form messages (POST /api/contact — stored always, emailed when
-- SMTP_* env vars are configured; readable in /admin → GET /api/admin/messages)
CREATE TABLE IF NOT EXISTS contact_messages (
  id         BIGINT        NOT NULL AUTO_INCREMENT PRIMARY KEY,
  created_at DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  name       VARCHAR(120)  NULL,
  email      VARCHAR(255)  NOT NULL,
  subject    VARCHAR(200)  NULL,
  message    TEXT          NOT NULL,
  lang       VARCHAR(8)    NULL,
  ip         VARCHAR(64)   NULL,
  status     VARCHAR(16)   NOT NULL DEFAULT 'new',
  INDEX contact_messages_created_idx (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
