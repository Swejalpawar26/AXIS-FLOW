<?php

declare(strict_types=1);

function getConnection(): PDO
{
    $dbDirectory = dirname(__DIR__) . '/data';
    if (!is_dir($dbDirectory)) {
        mkdir($dbDirectory, 0777, true);
    }

    $dbPath = $dbDirectory . '/axisflow_reviews.sqlite';
    $pdo = new PDO('sqlite:' . $dbPath);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

    $pdo->exec(
        "CREATE TABLE IF NOT EXISTS reviews (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
            text TEXT NOT NULL,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )"
    );

    return $pdo;
}
