<?php
declare(strict_types=1);

// Prefer Contabo Supabase config when present (gitignored / server-only).
$contabo = __DIR__ . '/ndasi_config.contabo.php';
if (is_file($contabo)) {
    return require $contabo;
}

return [
    'allowed_origins' => [
        'https://ndasi.com',
        'https://www.ndasi.com',
    ],
    'db' => [
        'host' => getenv('NDASI_DB_HOST') ?: '127.0.0.1',
        'port' => getenv('NDASI_DB_PORT') ?: '54322',
        'dbname' => getenv('NDASI_DB_NAME') ?: 'postgres',
        'user' => getenv('NDASI_DB_USER') ?: 'postgres',
        'password' => getenv('NDASI_DB_PASSWORD') ?: '',
        'sslmode' => getenv('NDASI_DB_SSLMODE') ?: 'prefer',
    ],
];
