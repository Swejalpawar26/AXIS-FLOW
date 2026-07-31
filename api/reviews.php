<?php

declare(strict_types=1);

require __DIR__ . '/db.php';

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$pdo = getConnection();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $rawBody = file_get_contents('php://input');
    $payload = json_decode($rawBody, true);

    if (!is_array($payload)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid JSON payload.']);
        exit;
    }

    $name = trim((string) ($payload['name'] ?? ''));
    $rating = (int) ($payload['rating'] ?? 0);
    $text = trim((string) ($payload['text'] ?? ''));

    if ($name === '' || $text === '' || !in_array($rating, [1, 2, 3, 4, 5], true)) {
        http_response_code(422);
        echo json_encode([
            'success' => false,
            'message' => 'Name, rating and review text are required.'
        ]);
        exit;
    }

    $stmt = $pdo->prepare(
        'INSERT INTO reviews (name, rating, text) VALUES (:name, :rating, :text)'
    );
    $stmt->execute([
        ':name' => $name,
        ':rating' => $rating,
        ':text' => $text,
    ]);

    $reviewId = (int) $pdo->lastInsertId();
    $selectStmt = $pdo->prepare(
        'SELECT id, name, rating, text, created_at FROM reviews WHERE id = :id'
    );
    $selectStmt->execute([':id' => $reviewId]);
    $review = $selectStmt->fetch();

    echo json_encode([
        'success' => true,
        'review' => $review,
    ]);
    exit;
}

$stmt = $pdo->query(
    'SELECT id, name, rating, text, created_at FROM reviews ORDER BY id DESC LIMIT 8'
);
$reviews = $stmt->fetchAll();

echo json_encode([
    'success' => true,
    'reviews' => $reviews,
]);
