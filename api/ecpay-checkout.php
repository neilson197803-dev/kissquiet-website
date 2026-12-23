<?php
// Kiss Quiet 官方商城 — 產生綠界 ECPay 簽章表單並自動導向刷卡／ATM／超商結帳頁
require_once __DIR__ . '/ecpay-config.php';
require_once __DIR__ . '/order-notify.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Method Not Allowed');
}

$orderNo       = preg_replace('/[^A-Za-z0-9]/', '', $_POST['order_no'] ?? ('KQ' . time()));
$totalAmount   = max(1, intval($_POST['total_amount'] ?? 0));
$itemName      = mb_substr(trim($_POST['item_name'] ?? 'Kiss Quiet 商品'), 0, 200, 'UTF-8');
$choosePayment = in_array($_POST['choose_payment'] ?? '', ['Credit', 'ATM', 'CVS', 'ALL'], true)
    ? $_POST['choose_payment']
    : 'ALL';

// 記錄訂單摘要至伺服器本地安全日誌（可日後替換為 MySQL）
$logEntry = [
    'time'     => date('Y-m-d H:i:s'),
    'order_no' => $orderNo,
    'amount'   => $totalAmount,
    'items'    => $itemName,
    'payment'  => $choosePayment,
    'name'     => $_POST['customer_name'] ?? '',
    'phone'    => $_POST['customer_phone'] ?? '',
    'email'    => $_POST['customer_email'] ?? '',
    'address'  => $_POST['shipping_address'] ?? '',
];
@file_put_contents(__DIR__ . '/orders.log.jsonl', json_encode($logEntry, JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);
kq_send_order_notification('新訂單建立通知', $logEntry);

$params = [
    'MerchantID'        => ECPAY_MERCHANT_ID,
    'MerchantTradeNo'   => substr($orderNo, 0, 20),
    'MerchantTradeDate' => date('Y/m/d H:i:s'),
    'PaymentType'       => 'aio',
    'TotalAmount'       => $totalAmount,
    'TradeDesc'         => 'Kiss Quiet 凱斯克官方購物商城訂單',
    'ItemName'          => $itemName,
    'ReturnURL'         => SITE_BASE_URL . '/api/ecpay-notify.php',
    'OrderResultURL'    => SITE_BASE_URL . '/shop.html?paid=' . urlencode($orderNo),
    'ChoosePayment'     => $choosePayment,
    'EncryptType'       => 1,
];
$params['CheckMacValue'] = ecpay_generate_check_mac($params, ECPAY_HASH_KEY, ECPAY_HASH_IV);
?>
<!DOCTYPE html>
<html lang="zh-Hant">
<head><meta charset="UTF-8"><title>正在導向綠界安全金流...</title></head>
<body style="background:#09090b;color:#f4f4f5;font-family:sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;">
  <div style="text-align:center;">
    <h2>🔒 正在安全導向綠界 ECPay 結帳頁面...</h2>
    <p>訂單編號：<?= htmlspecialchars($orderNo) ?> ｜ 金額：NT$<?= number_format($totalAmount) ?></p>
    <form id="ecpayForm" method="POST" action="<?= htmlspecialchars(ECPAY_ACTION_URL) ?>">
      <?php foreach ($params as $k => $v): ?>
        <input type="hidden" name="<?= htmlspecialchars($k) ?>" value="<?= htmlspecialchars((string)$v) ?>" />
      <?php endforeach; ?>
      <noscript><button type="submit">若未自動跳轉，請點此前往付款</button></noscript>
    </form>
  </div>
  <script>document.getElementById('ecpayForm').submit();</script>
</body>
</html>
