<?php
// Kiss Quiet 官方商城 — 輕量即時庫存 API（無需資料庫，適用遠振與一般 PHP 虛擬主機）
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

$stockFile = __DIR__ . '/stock.json';
require_once __DIR__ . '/stock-config.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (file_exists($stockFile)) {
        readfile($stockFile);
    } else {
        echo json_encode([
            'defaultStock' => 20,
            'updatedAt' => date('c'),
            'products' => ['aibarza-1616' => 0, 'platinum-1300' => 0]
        ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    }
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);
    if (!is_array($data)) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Invalid JSON']);
        exit;
    }
    $pw = isset($data['password']) ? (string)$data['password'] : '';
    if (!hash_equals($KQ_STOCK_PASSWORD, $pw)) {
        http_response_code(403);
        echo json_encode(['ok' => false, 'error' => '管理密碼錯誤']);
        exit;
    }
    $products = isset($data['products']) && is_array($data['products']) ? $data['products'] : [];
    $clean = [];
    foreach ($products as $k => $v) {
        $key = preg_replace('/[^a-zA-Z0-9_\-:]/', '', (string)$k);
        if ($key !== '') {
            $clean[$key] = max(0, (int)$v);
        }
    }
    $payload = [
        'defaultStock' => isset($data['defaultStock']) ? max(0, (int)$data['defaultStock']) : 20,
        'updatedAt' => date('c'),
        'products' => $clean
    ];
    $ok = file_put_contents($stockFile, json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT), LOCK_EX);
    if ($ok === false) {
        http_response_code(500);
        echo json_encode(['ok' => false, 'error' => '無法寫入 stock.json，請確認 api/ 資料夾寫入權限']);
        exit;
    }
    echo json_encode(['ok' => true, 'updatedAt' => $payload['updatedAt']], JSON_UNESCAPED_UNICODE);
    exit;
}

http_response_code(405);
echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
