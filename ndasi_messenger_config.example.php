<?php
declare(strict_types=1);

/**
 * Copy to ndasi_messenger_config.php on the server (never commit secrets).
 */
return [
    'page_id' => '272264419298083',
    'app_id' => '2067670727043701', // NDASI Meta App
    'page_access_token' => 'REPLACE_WITH_PAGE_ACCESS_TOKEN', // from this app
    'app_secret' => 'REPLACE_WITH_META_APP_SECRET', // App Secret of 2067670727043701
    'verify_token' => 'REPLACE_WITH_RANDOM_VERIFY_STRING',
    'mail_to' => 'info@ndasi.com',
    'mail_from' => 'info@ndasi.com',
    'notify_on_message' => true, // Sofort-Mail bei jeder User-Nachricht
    'graph_version' => 'v21.0',
    'deepseek_api_key' => '', // optional
    'deepseek_base_url' => 'https://api.deepseek.com',
    'deepseek_model' => 'deepseek-chat',
    'session_dir' => __DIR__ . '/messenger_sessions',
    'idle_minutes' => 30,
];
