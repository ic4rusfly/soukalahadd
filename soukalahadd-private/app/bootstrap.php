<?php

declare(strict_types=1);

/**
 * Application bootstrap.
 *
 * This file is included by the public front controller (public/index.php) and
 * by the private command line tool (bin/console.php). It never outputs
 * anything itself; the kernel sends the response.
 */
if (!defined('SOUK_PRIVATE_ROOT')) {
    define('SOUK_PRIVATE_ROOT', dirname(__DIR__));
}

require SOUK_PRIVATE_ROOT . '/app/Autoloader.php';

// SoukAlAhad\ => <private root>/app/
\Autoloader::register(SOUK_PRIVATE_ROOT . '/app');
