<?php
// =========================================================================
// Kiss Quiet 凱斯克官方商城 — 藍新金流 NewebPay 背景付款結果通知 (NotifyURL)
// =========================================================================
require_once __DIR__ . '/newebpay-config.php';

$status    = $_POST['Status']    ?? '';
$tradeInfo = $_POST['TradeInfo'] ?? '';
$tradeSha  = $_POST['TradeSha']  ?? '';

if (!$tradeInfo || !$tradeSha) {
    http_response_code(400);
    exit('INVALID_CALLBACK');
}

// 1. 驗證 TradeSha 防止竄改
$expectedSha = newebpay_sha256($tradeInfo, NEWEBPAY_HASH_KEY, NEWEBPAY_HASH_IV);
if (!hash_equals($expectedSha, strtoupper($tradeSha))) {
    http_response_code(400);
    exit('INVALID_SIGNATURE');
}

// 2. 解密 TradeInfo
$decoded = newebpay_decrypt($tradeInfo, NEWEBPAY_HASH_KEY, NEWEBPAY_HASH_IV);
$result  = $decoded['Result'] ?? $decoded ?? [];

$orderNo = $result['MerchantOrderNo'] ?? 'UNKNOWN';
$amt     = $result['Amt'] ?? 0;
$tradeNo = $result['TradeNo'] ?? '';
$payType = $result['PaymentType'] ?? '';
$payTime = $result['PayTime'] ?? date('Y-m-d H:i:s');
$isSuccess = ($status === 'SUCCESS' || ($decoded['Status'] ?? '') === 'SUCCESS');

// 3. 寫入付款回傳紀錄
$log = [
    'time'     => date('Y-m-d H:i:s'),
    'gateway'  => 'NewebPay',
    'status'   => $isSuccess ? 'PAID' : 'FAILED',
    'order_no' => $orderNo,
    'trade_no' => $tradeNo,
    'amount'   => $amt,
    'pay_type' => $payType,
    'pay_time' => $payTime,
    'message'  => $decoded['Message'] ?? '',
];
@file_put_contents(
    __DIR__ . '/orders_log.jsonl',
    json_encode($log, JSON_UNESCAPED_UNICODE) . PHP_EOL,
    FILE_APPEND | LOCK_EX
);

// 4. 付款成功寄送通知信給美克斯業務信箱
if ($isSuccess) {
    $subject = "=?UTF-8?B?" . base64_encode("【Kiss Quiet 官網收款通知】訂單 {$orderNo} 已透過藍新金流付款 NT$ {$amt}") . "?=";
    $body    = "Kiss Quiet 凱斯克官方商城 — 藍新金流付款成功通知\n\n"
             . "訂單編號：{$orderNo}\n"
             . "藍新交易序號：{$tradeNo}\n"
             . "實付金額：NT$ {$amt}\n"
             . "付款方式：{$payType}\n"
             . "付款時間：{$payTime}\n";
    $headers = "From: noreply@kissquiet.com.tw\r\nContent-Type: text/plain; charset=UTF-8\r\n";
    @mail(ORDER_NOTIFY_EMAIL, $subject, $body, $headers);
}

echo 'OK';
