<?php
// =========================================================================
// Kiss Quiet 凱斯克 — 線上保固註冊 & RMA 報修通知端點
// =========================================================================
header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method Not Allowed']);
    exit;
}

$raw  = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    $data = $_POST;
}

$recipients = 'molly@maxux-tech.com, yvonne@maxux-tech.com';
$rawType    = $data['type'] ?? 'rma';
$type       = $rawType === 'register' ? '產品保固註冊' : ($rawType === 'contact' ? '官網聯絡洽詢' : '線上 RMA 報修申請');
$refCode    = trim($data['code'] ?? ('KQ-' . date('YmdHis')));
$name       = trim($data['name'] ?? '');
$phone      = trim($data['phone'] ?? '');
$email      = trim($data['email'] ?? '');
$product    = trim($data['product'] ?? '');
$serial     = trim($data['serial'] ?? '');
$detail     = trim($data['detail'] ?? '');

$record = [
    'time'    => date('Y-m-d H:i:s'),
    'type'    => $type,
    'code'    => $refCode,
    'name'    => $name,
    'phone'   => $phone,
    'email'   => $email,
    'product' => $product,
    'serial'  => $serial,
    'detail'  => $detail,
];
@file_put_contents(
    __DIR__ . '/rma_log.jsonl',
    json_encode($record, JSON_UNESCAPED_UNICODE) . PHP_EOL,
    FILE_APPEND | LOCK_EX
);

$subject = "=?UTF-8?B?" . base64_encode("【Kiss Quiet {$type}】{$refCode} - {$product}") . "?=";
$body    = "Kiss Quiet 凱斯克官方網站 — {$type}\n\n"
         . "單號 / 憑證：{$refCode}\n"
         . "聯絡人：{$name}\n"
         . "電話：{$phone}\n"
         . "信箱：{$email}\n"
         . "產品型號：{$product}\n"
         . "產品序號 (S/N)：{$serial}\n"
         . "詳細說明：{$detail}\n"
         . "提交時間：{$record['time']}\n";
$headers = "From: noreply@kissquiet.com.tw\r\nContent-Type: text/plain; charset=UTF-8\r\n";
$sent    = @mail($recipients, $subject, $body, $headers);

echo json_encode(['ok' => true, 'code' => $refCode, 'mailed' => (bool)$sent]);
