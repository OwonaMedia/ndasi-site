<?php
/**
 * NDASI admin gate — credentials not in git.
 */
if (session_status() !== PHP_SESSION_ACTIVE) {
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'secure' => (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off'),
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
    session_start();
}

const NDASI_ADMIN_USER = 'ndasiadmin';
const NDASI_ADMIN_HASH = '$2y$10$jKLvF0pnlePps1tSPR/Daeh5oYHvl3xtoZYlozQQIskRrl9F1LeZG';

function ndasi_csrf_token(): string {
    if (empty($_SESSION['ndasi_csrf']) || !is_string($_SESSION['ndasi_csrf'])) {
        $_SESSION['ndasi_csrf'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['ndasi_csrf'];
}

function ndasi_csrf_field(): string {
    return '<input type="hidden" name="ndasi_csrf" value="' .
        htmlspecialchars(ndasi_csrf_token(), ENT_QUOTES, 'UTF-8') . '">';
}

function ndasi_csrf_ok(): bool {
    $sent = (string)($_POST['ndasi_csrf'] ?? '');
    $expected = (string)($_SESSION['ndasi_csrf'] ?? '');
    return $expected !== '' && hash_equals($expected, $sent);
}

function ndasi_require_admin(): void {
    if (!empty($_SESSION['ndasi_admin']) && $_SESSION['ndasi_admin'] === true) {
        ndasi_csrf_token();
        return;
    }

    $error = '';
    if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['ndasi_login'])) {
        $user = trim((string)($_POST['username'] ?? ''));
        $pass = (string)($_POST['password'] ?? '');
        if ($user === NDASI_ADMIN_USER && password_verify($pass, NDASI_ADMIN_HASH)) {
            session_regenerate_id(true);
            $_SESSION['ndasi_admin'] = true;
            ndasi_csrf_token();
            header('Location: ' . strtok($_SERVER['REQUEST_URI'], '?'));
            exit;
        }
        $error = 'Login fehlgeschlagen.';
    }

    if (isset($_GET['logout'])) {
        $_SESSION = [];
        if (ini_get('session.use_cookies')) {
            $p = session_get_cookie_params();
            setcookie(session_name(), '', time() - 42000, $p['path'] ?? '/', $p['domain'] ?? '', !empty($p['secure']), !empty($p['httponly']));
        }
        session_destroy();
        header('Location: dashboard.php');
        exit;
    }

    header('Content-Type: text/html; charset=utf-8');
    header('Cache-Control: no-store');
    $errHtml = $error !== '' ? '<p style="color:#b00020">' . htmlspecialchars($error, ENT_QUOTES, 'UTF-8') . '</p>' : '';
    echo '<!DOCTYPE html><html lang="de"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>NDASI Admin Login</title>
    <style>body{font-family:system-ui,sans-serif;max-width:360px;margin:10vh auto;padding:24px}label{display:block;margin:12px 0 4px}input{width:100%;padding:10px;box-sizing:border-box}button{margin-top:16px;padding:10px 16px;width:100%}</style>
    </head><body><h1>NDASI Admin</h1>' . $errHtml . '
    <form method="post" autocomplete="username">
      <input type="hidden" name="ndasi_login" value="1">
      <label>Benutzer<input name="username" required autocomplete="username"></label>
      <label>Passwort<input type="password" name="password" required autocomplete="current-password"></label>
      <button type="submit">Anmelden</button>
    </form></body></html>';
    exit;
}

ndasi_require_admin();
