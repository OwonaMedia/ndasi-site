<?php
declare(strict_types=1);
require_once __DIR__ . '/ndasi_db.php';

$email = filter_var($_GET['email'] ?? $_POST['email'] ?? '', FILTER_VALIDATE_EMAIL);
$done = false;
$error = '';

if ($email) {
    try {
        $pdo = ndasi_pdo();
        $stmt = $pdo->prepare(
            "UPDATE newsletter_subscribers SET status='unsubscribed', newsletter=FALSE, updated_at=NOW() WHERE email=?"
        );
        $stmt->execute([$email]);
        $done = true;
    } catch (Throwable $e) {
        $error = 'Unable to update subscription.';
    }
}

header('Content-Type: text/html; charset=utf-8');
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Unsubscribe | NDASI</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="inner-container" style="max-width:560px;margin:80px auto;padding:24px;">
    <h1>NDASI Newsletter</h1>
    <?php if ($done): ?>
      <p>You have been unsubscribed: <?= htmlspecialchars($email, ENT_QUOTES, 'UTF-8') ?></p>
    <?php elseif ($error): ?>
      <p><?= htmlspecialchars($error, ENT_QUOTES, 'UTF-8') ?></p>
    <?php else: ?>
      <form method="post">
        <label for="email">Email</label>
        <input id="email" name="email" type="email" required style="width:100%;padding:12px;margin:12px 0;">
        <button type="submit" class="cta-button">Unsubscribe</button>
      </form>
    <?php endif; ?>
    <p><a href="index.html">Back to NDASI</a></p>
  </div>
</body>
</html>
