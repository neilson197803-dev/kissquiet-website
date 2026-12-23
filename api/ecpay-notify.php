<?php
// Kiss Quiet 官方商城 — 綠界 ECPay 伺服器端付款完成背景通知（ReturnURL）
require_once __DIR__ . '/ecpay-config.php';
require_once __DIR__ . '/order-notify.php';

$receivedMac = $_POST['CheckMacValue'] ?? '';
$expectedMac = ecpay_generate_check_mac($_POST, ECPAY_HASH_KEY, ECPAY_HASH_IV);

if (!hash_equals($expectedMac, strtoupper($receivedMac))) {
    http_response_code(400);
    exit('0|CheckMacValue Error');
}

$record = [
    'paid_at'         => date('Y-m-d H:i:s'),
    'MerchantTradeNo' => $_POST['MerchantTradeNo'] ?? '',
    'RtnCode'         => $_POST['RtnCode'] ?? '',
    'RtnMsg'          => $_POST['RtnMsg'] ?? '',
    'TradeNo'         => $_POST['TradeNo'] ?? '',
    'TradeAmt'        => $_POST['TradeAmt'] ?? '',
    'PaymentType'     => $_POST['PaymentType'] ?? '',
];
@file_put_contents(__DIR__ . '/paid.log.jsonl', json_encode($record, JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);
if (($record['RtnCode'] ?? '') === '1') {
    kq_send_order_notification('綠界付款成功通知', [
        'order_no' => $record['MerchantTradeNo'],
        'amount'   => $record['TradeAmt'],
        'payment'  => $record['PaymentType'],
        'items'    => '綠界交易編號 ' . $record['TradeNo'],
        'name'     => '已完成付款',
        'phone'    => '-',
        'email'    => '-',
        'address'  => '請核對 orders.log.jsonl 出貨',
        'time'     => $record['paid_at'],
    ]);
}

// 依綠界規範回傳 1|OK 表示已成功收到付款通知
echo '1|OK';
