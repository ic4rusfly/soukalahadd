<?php

declare(strict_types=1);

/**
 * 0001 — Core CMS schema.
 *
 * Every table lives in the private MySQL database. Nothing here is reachable
 * from the document root.
 */
return [
    'name' => '0001_create_core_tables',
    'up' => static function (string $driver): array {
        $statements = [];

        $statements = array_merge($statements, SoukAlAhad\Support\Schema::create('users', static function (SoukAlAhad\Support\Table $t): void {
            $t->increments('id');
            $t->string('email', 190);
            $t->string('password_hash', 255);
            $t->string('display_name', 120);
            $t->string('role', 20);
            $t->boolean('is_active');
            $t->dateTime('last_login_at');
            $t->dateTime('created_at');
            $t->dateTime('updated_at');
            $t->unique('email');
        }, $driver));

        $statements = array_merge($statements, SoukAlAhad\Support\Schema::create('articles', static function (SoukAlAhad\Support\Table $t): void {
            $t->increments('id');
            $t->string('slug', 190);
            $t->string('status', 20);
            $t->integer('sort_order');
            $t->dateTime('published_at');
            $t->dateTime('created_at');
            $t->dateTime('updated_at');
            $t->unique('slug');
        }, $driver));

        $statements = array_merge($statements, SoukAlAhad\Support\Schema::create('article_translations', static function (SoukAlAhad\Support\Table $t): void {
            $t->increments('id');
            $t->integer('article_id');
            $t->string('locale', 5);
            $t->string('title', 255);
            $t->string('dek', 500);
            $t->string('meta_title', 255);
            $t->string('meta_description', 500);
            $t->longText('body');
            $t->longText('sources');
            $t->longText('credits');
            $t->unique('article_id', 'locale');
            $t->foreign('article_id', 'id', 'articles', 'CASCADE');
        }, $driver));

        $statements = array_merge($statements, SoukAlAhad\Support\Schema::create('shops', static function (SoukAlAhad\Support\Table $t): void {
            $t->increments('id');
            $t->string('slug', 190);
            $t->string('status', 20);
            $t->string('category', 120);
            $t->string('city', 120);
            $t->string('address', 255);
            $t->string('phone', 60);
            $t->string('source_url', 500);
            $t->dateTime('source_checked_at');
            $t->dateTime('permission_granted_at');
            $t->text('permission_evidence');
            $t->string('verification_method', 120);
            $t->dateTime('verified_at');
            $t->dateTime('published_at');
            $t->dateTime('created_at');
            $t->dateTime('updated_at');
            $t->unique('slug');
        }, $driver));

        $statements = array_merge($statements, SoukAlAhad\Support\Schema::create('shop_translations', static function (SoukAlAhad\Support\Table $t): void {
            $t->increments('id');
            $t->integer('shop_id');
            $t->string('locale', 5);
            $t->string('name', 255);
            $t->text('description');
            $t->unique('shop_id', 'locale');
            $t->foreign('shop_id', 'id', 'shops', 'CASCADE');
        }, $driver));

        $statements = array_merge($statements, SoukAlAhad\Support\Schema::create('images', static function (SoukAlAhad\Support\Table $t): void {
            $t->increments('id');
            $t->string('filename', 190);
            $t->string('original_name', 255);
            $t->string('mime_type', 100);
            $t->integer('byte_size');
            $t->integer('width');
            $t->integer('height');
            $t->text('alt_text');
            $t->text('credit');
            $t->string('license', 120);
            $t->string('license_url', 500);
            $t->integer('uploaded_by');
            $t->dateTime('created_at');
            $t->unique('filename');
            $t->foreign('uploaded_by', 'id', 'users', 'SET NULL');
        }, $driver));

        $statements = array_merge($statements, SoukAlAhad\Support\Schema::create('ad_placements', static function (SoukAlAhad\Support\Table $t): void {
            $t->increments('id');
            $t->string('slot', 60);
            $t->string('label', 120);
            $t->boolean('is_active');
            $t->string('network', 120);
            $t->text('notes');
            $t->dateTime('created_at');
            $t->dateTime('updated_at');
            $t->unique('slot');
        }, $driver));

        $statements = array_merge($statements, SoukAlAhad\Support\Schema::create('consents', static function (SoukAlAhad\Support\Table $t): void {
            $t->increments('id');
            $t->string('choice', 40);
            $t->string('locale', 5);
            $t->string('ip_hash', 64);
            $t->string('user_agent_hash', 64);
            $t->dateTime('created_at');
            $t->dateTime('expires_at');
            $t->index('created_at');
        }, $driver));

        $statements = array_merge($statements, SoukAlAhad\Support\Schema::create('audit_log', static function (SoukAlAhad\Support\Table $t): void {
            $t->increments('id');
            $t->integer('user_id');
            $t->string('action', 80);
            $t->string('entity_type', 60);
            $t->integer('entity_id');
            $t->string('summary', 500);
            $t->string('ip_hash', 64);
            $t->string('user_agent', 255);
            $t->dateTime('created_at');
            $t->index('created_at');
        }, $driver));

        $statements = array_merge($statements, SoukAlAhad\Support\Schema::create('login_attempts', static function (SoukAlAhad\Support\Table $t): void {
            $t->increments('id');
            $t->string('email_hash', 64);
            $t->string('ip_hash', 64);
            $t->boolean('successful');
            $t->dateTime('created_at');
            $t->index('email_hash', 'created_at');
        }, $driver));

        $statements = array_merge($statements, SoukAlAhad\Support\Schema::create('migrations', static function (SoukAlAhad\Support\Table $t): void {
            $t->increments('id');
            $t->string('name', 190);
            $t->dateTime('applied_at');
            $t->unique('name');
        }, $driver));

        return $statements;
    },
];
