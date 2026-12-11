<?php
declare(strict_types=1);

function ndasi_config(): array {
    static $cfg = null;
    if ($cfg === null) {
        $cfg = require __DIR__ . '/ndasi_config.php';
    }
    return $cfg;
}

function ndasi_pdo(): PDO {
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }
    $db = ndasi_config()['db'];
    $dsn = sprintf(
        'pgsql:host=%s;port=%s;dbname=%s;sslmode=%s',
        $db['host'],
        $db['port'],
        $db['dbname'],
        $db['sslmode']
    );
    $pdo = new PDO($dsn, $db['user'], $db['password'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    return $pdo;
}

function ndasi_request_origin_ok(): bool {
    $allowed = ndasi_config()['allowed_origins'];
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origin !== '' && in_array($origin, $allowed, true)) {
        return true;
    }
    $referer = $_SERVER['HTTP_REFERER'] ?? '';
    if ($referer !== '') {
        foreach ($allowed as $a) {
            if ($referer === $a || strpos($referer, $a . '/') === 0) {
                return true;
            }
        }
    }
    // Same-host form posts sometimes omit Origin; accept Host match without foreign Origin/Referer
    if ($origin === '' && $referer === '') {
        $host = strtolower($_SERVER['HTTP_HOST'] ?? '');
        return in_array($host, ['ndasi.com', 'www.ndasi.com'], true);
    }
    return false;
}

function ndasi_send_cors_headers(): void {
    $allowed = ndasi_config()['allowed_origins'];
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if (in_array($origin, $allowed, true)) {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Vary: Origin');
        header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
        header('Access-Control-Allow-Headers: Content-Type');
    }
}
