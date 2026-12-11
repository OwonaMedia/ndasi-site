<?php
header('Content-Type: application/json');
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

$response = ['success' => false, 'message' => 'An unknown error occurred.'];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = filter_var($_POST['email'] ?? '', FILTER_SANITIZE_EMAIL);

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $response = ['success' => false, 'message' => 'Please enter a valid email address.'];
    } else {
        $subscribersFile = 'newsletter_subscribers.json';
        $subscribers = [];

        if (file_exists($subscribersFile)) {
            $jsonContent = file_get_contents($subscribersFile);
            if ($jsonContent) {
                $subscribers = json_decode($jsonContent, true);
                if (json_last_error() !== JSON_ERROR_NONE) {
                    $response = ['success' => false, 'message' => 'Error reading subscribers file.'];
                    echo json_encode($response);
                    exit;
                }
            }
        }

        // Find and remove the subscriber
        $found = false;
        foreach ($subscribers as $key => $subscriber) {
            if ($subscriber['email'] === $email) {
                unset($subscribers[$key]);
                $found = true;
                break;
            }
        }

        if ($found) {
            // Re-index array and save
            $subscribers = array_values($subscribers);
            if (file_put_contents($subscribersFile, json_encode($subscribers, JSON_PRETTY_PRINT))) {
                $response = ['success' => true, 'message' => 'Subscriber successfully removed: ' . $email];
            } else {
                $response = ['success' => false, 'message' => 'Failed to save changes.'];
            }
        } else {
            $response = ['success' => false, 'message' => 'Email address not found: ' . $email];
        }
    }
} elseif ($_SERVER['REQUEST_METHOD'] === 'GET' && isset($_GET['email'])) {
    // Alternative GET method for testing
    $email = filter_var($_GET['email'], FILTER_SANITIZE_EMAIL);

    $subscribersFile = 'newsletter_subscribers.json';
    $subscribers = [];

    if (file_exists($subscribersFile)) {
        $jsonContent = file_get_contents($subscribersFile);
        if ($jsonContent) {
            $subscribers = json_decode($jsonContent, true);
            if (json_last_error() === JSON_ERROR_NONE) {
                // Find and remove the subscriber
                $found = false;
                foreach ($subscribers as $key => $subscriber) {
                    if ($subscriber['email'] === $email) {
                        unset($subscribers[$key]);
                        $found = true;
                        break;
                    }
                }

                if ($found) {
                    // Re-index array and save
                    $subscribers = array_values($subscribers);
                    if (file_put_contents($subscribersFile, json_encode($subscribers, JSON_PRETTY_PRINT))) {
                        $response = ['success' => true, 'message' => 'Subscriber successfully removed: ' . $email];
                    } else {
                        $response = ['success' => false, 'message' => 'Failed to save changes.'];
                    }
                } else {
                    $response = ['success' => false, 'message' => 'Email address not found: ' . $email];
                }
            } else {
                $response = ['success' => false, 'message' => 'Error reading subscribers file.'];
            }
        } else {
            $response = ['success' => false, 'message' => 'Subscribers file is empty.'];
        }
    } else {
        $response = ['success' => false, 'message' => 'Subscribers file not found.'];
    }
} else {
    $response = ['success' => false, 'message' => 'Invalid request method. Use POST with email parameter or GET with email query parameter.'];
}

echo json_encode($response);
?>
