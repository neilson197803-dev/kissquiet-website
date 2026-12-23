<?php
// =========================================================================
// Kiss Quiet 凱斯克官方商城 — 藍新金流 NewebPay MPG 2.0 結帳跳轉端點
// =========================================================================
require_once __DIR__ . '/newebpay-config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Method Not Allowed');
}

$orderNo = preg_replace('/[^A-Za-z0-9_]/', '', $_POST['order_no'] ?? ('KQ' . time()));
$orderNo = substr($orderNo, 0, 30); // 藍新 MerchantOrderNo 上限 30 字元
$amount  = max(1, (int)($_POST['total_amount'] ?? 0));
$itemRaw = trim($_POST['item_name'] ?? 'Kiss Quiet 官方商城商品');
$itemDesc = mb_substr(str_replace('#', ' / ', $itemRaw), 0, 50, 'UTF-8'); // 藍新 ItemDesc 建議 <= 50 字
$payMethod = $_POST['choose_payment'] ?? 'Credit';
$custName  = trim($_POST['customer_name'] ?? '');
$custPhone = trim($_POST['customer_phone'] ?? '');
$custEmail = filter_var(trim($_POST['customer_email'] ?? ''), FILTER_VALIDATE_EMAIL) ?: ORDER_FALLBACK_EMAIL;
$custAddr  = trim($_POST['shipping_address'] ?? '');

// 1. 寫入本機訂單暫存紀錄（供查帳與對帳）
$orderRecord = [
    'time'     => date('Y-m-d H:i:s'),
    'gateway'  => 'NewebPay',
    'env'      => NEWEBPAY_IS_PRODUCTION ? 'PROD' : 'STAGE',
    'order_no' => $orderNo,
    'amount'   => $amount,
    'items'    => $itemRaw,
    'payment'  => $payMethod,
    'name'     => $custName,
    'phone'    => $custPhone,
    'email'    => $custEmail,
    'address'  => $custAddr,
    'status'   => 'PENDING_PAYMENT',
];
@file_put_contents(
    __DIR__ . '/orders_log.jsonl',
    json_encode($orderRecord, JSON_UNESCAPED_UNICODE) . PHP_EOL,
    FILE_APPEND | LOCK_EX
);

// 2. 組裝藍新金流 MPG 2.0 交易參數
$tradeData = [
    'MerchantID'      => NEWEBPAY_MERCHANT_ID,
    'RespondType'     => 'JSON',
    'TimeStamp'       => (string)time(),
    'Version'         => NEWEBPAY_VERSION,
    'MerchantOrderNo' => $orderNo,
    'Amt'             => $amount,
    'ItemDesc'        => $itemDesc,
    'Email'           => $custEmail,
    'LoginType'       => 0,
    'ReturnURL'       => SITE_BASE_URL . '/shop.html?paid=1&gateway=newebpay&order=' . urlencode($orderNo),
    'NotifyURL'       => SITE_BASE_URL . '/api/newebpay-notify.php',
    'ClientBackURL'   => SITE_BASE_URL . '/shop.html',
    'OrderComment'    => mb_substr("收件人:{$custName} 電話:{$custPhone} 地址:{$custAddr}", 0, 280, 'UTF-8'),
];

// 依結帳方式開啟對應藍新收款通道
if ($payMethod === 'Credit') {
    $tradeData['CREDIT'] = 1;
} elseif ($payMethod === 'LINEPay') {
    $tradeData['LINEPAY'] = 1;
} elseif ($payMethod === 'ATM') {
    $tradeData['VACC'] = 1;
} elseif ($payMethod === 'CVS') {
    $tradeData['CVS'] = 1;
} else {
    // 預設同時開啟信用卡、ATM、超商代碼
    $tradeData['CREDIT'] = 1;
    $tradeData['VACC']   = 1;
    $tradeData['CVS']    = 1;
}

$tradeInfo = newebpay_encrypt($tradeData, NEWEBPAY_HASH_KEY, NEWEBPAY_HASH_IV);
$tradeSha  = newebpay_sha256($tradeInfo, NEWEBPAY_HASH_KEY, NEWEBPAY_HASH_IV);
?>
<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>正在安全導向藍新金流 NewebPay...</title>
  <style>
    body { margin:0; min-height:100vh; display:flex; align-items:center; justify-content:center; background:#0b0c10; color:#f4f4f5; font-family:"Noto Sans TC", sans-serif; }
    .box { text-align:center; padding:36px 42px; border:1px solid rgba(255,255,255,0.14); border-radius:16px; background:#14161f; max-width:420px; }
    h1 { font-size:1.25rem; margin:0 0 10px; }
    p { font-size:0.9rem; color:#a1a1aa; margin:0 0 18px; line-height:1.6; }
    button { background:linear-gradient(90deg,#2563eb,#7c3aed); color:#fff; border:none; border-radius:999px; padding:10px 24px; font-weight:700; cursor:pointer; }
  </style>
</head>
<body>
  <div class="box">
    <h1>正在前往藍新金流安全付款頁</h1>
    <p>訂單編號：<strong><?= htmlspecialchars($orderNo, ENT_QUOTES, 'UTF-8') ?></strong><br />應付金額：<strong>NT$ <?= number_format($amount) ?></strong></p>
    <form id="newebpayForm" method="POST" action="<?= htmlspecialchars(NEWEBPAY_ACTION_URL, ENT_QUOTES, 'UTF-8') ?>">
      <input type="hidden" name="MerchantID" value="<?= htmlspecialchars(NEWEBPAY_MERCHANT_ID, ENT_QUOTES, 'UTF-8') ?>" />
      <input type="hidden" name="TradeInfo"  value="<?= htmlspecialchars($tradeInfo, ENT_QUOTES, 'UTF-8') ?>" />
      <input type="hidden" name="TradeSha"   value="<?= htmlspecialchars($tradeSha, ENT_QUOTES, 'UTF-8') ?>" />
      <input type="hidden" name="Version"    value="<?= htmlspecialchars(NEWEBPAY_VERSION, ENT_QUOTES, 'UTF-8') ?>" />
      <button type="submit">若未自動跳轉，請點此繼續付款</button>
    </form>
  </div>
  <script>document.getElementById('newebpayForm').submit();</script>
</body>
</html>
