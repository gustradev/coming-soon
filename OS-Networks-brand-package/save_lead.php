<?php
// Simple endpoint to save leads to CSV and SQLite.
header('Content-Type: application/json; charset=utf-8');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Method not allowed']);
    exit;
}

$name = isset($_POST['name']) ? trim($_POST['name']) : '';
$email = isset($_POST['email']) ? trim($_POST['email']) : '';
$whatsapp = isset($_POST['whatsapp']) ? trim($_POST['whatsapp']) : '';

if ($name === '' || $email === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'message' => 'Nama dan email wajib diisi.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'message' => 'Email tidak valid.']);
    exit;
}

$timestamp = date('Y-m-d H:i:s');
$dir = __DIR__;
$csvFile = $dir . '/leads.csv';
$sqliteFile = $dir . '/first-lead.sqlite';

try {
    // Append to CSV
    $fp = fopen($csvFile, 'a');
    if ($fp === false) {
        throw new Exception('Tidak dapat membuka CSV untuk ditulis.');
    }
    fputcsv($fp, [$timestamp, $name, $email, $whatsapp]);
    fclose($fp);

    // Save to SQLite
    $pdo = new PDO('sqlite:' . $sqliteFile);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->exec("CREATE TABLE IF NOT EXISTS leads (id INTEGER PRIMARY KEY AUTOINCREMENT, created_at TEXT, name TEXT, email TEXT, whatsapp TEXT)");
    $stmt = $pdo->prepare('INSERT INTO leads (created_at, name, email, whatsapp) VALUES (:created_at, :name, :email, :whatsapp)');
    $stmt->execute([':created_at' => $timestamp, ':name' => $name, ':email' => $email, ':whatsapp' => $whatsapp]);

    echo json_encode(['ok' => true, 'message' => 'Terima kasih — data tersimpan.']);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => $e->getMessage()]);
}
