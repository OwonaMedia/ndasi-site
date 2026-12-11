<?php
// Test mail function
$to = 'test@ndasi.com';
$subject = 'NDASI Mail Test';
$message = 'This is a test email from NDASI server.';
$headers = 'From: info@ndasi.com' . "\r\n" .
           'Reply-To: info@ndasi.com' . "\r\n" .
           'X-Mailer: PHP/' . phpversion();

// Try to send mail
$result = mail($to, $subject, $message, $headers);

// Get last error
$error = error_get_last();

// Log to file
$logData = date('Y-m-d H:i:s') . " - Mail test\n";
$logData .= "To: $to\n";
$logData .= "Result: " . ($result ? 'true' : 'false') . "\n";
$logData .= "Error: " . ($error ? $error['message'] : 'none') . "\n";
$logData .= "PHP Version: " . phpversion() . "\n";
$logData .= "Server: " . $_SERVER['SERVER_NAME'] . "\n\n";

file_put_contents('mail_test_log.txt', $logData, FILE_APPEND);

// Return result
header('Content-Type: application/json');
echo json_encode([
    'mail_result' => $result,
    'error' => $error ? $error['message'] : null,
    'php_version' => phpversion(),
    'server' => $_SERVER['SERVER_NAME']
]);
?>
