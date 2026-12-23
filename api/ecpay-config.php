<?php
// =========================================================================
// Kiss Quiet 凱斯克官方商城 — 綠界科技 ECPay 金流設定檔
// =========================================================================
// 1. 目前預設使用綠界官方「測試沙盒」金鑰，上傳至遠振 PHP 主機即可測試刷卡流程。
// 2. 貴司通過綠界企業審核後，只需將下方 3 組金鑰換成正式值並將 ECPAY_IS_PRODUCTION 改為 true！

define('ECPAY_IS_PRODUCTION', false); // 正式上線請改為 true

if (ECPAY_IS_PRODUCTION) {
    define('ECPAY_ACTION_URL', 'https://payment.ecpay.com.tw/Cashier/AioCheckOut/V5');
    define('ECPAY_MERCHANT_ID', '請填入您的正式特店編號');
    define('ECPAY_HASH_KEY',    '請填入您的正式HashKey');
    define('ECPAY_HASH_IV',     '請填入您的正式HashIV');
} else {
    // 綠界官方測試環境（測試卡號：4311-9522-2222-2222，安全碼 222，任意未來年月）
    define('ECPAY_ACTION_URL', 'https://payment-stage.ecpay.com.tw/Cashier/AioCheckOut/V5');
    define('ECPAY_MERCHANT_ID', '3002607');
    define('ECPAY_HASH_KEY',    'pwFHCqoQZGmho4w6');
    define('ECPAY_HASH_IV',     'EkRm7iFT261dpevs');
}

// 您的正式網域（請於上線時確認與實際網址一致）
define('SITE_BASE_URL', 'https://' . ($_SERVER['HTTP_HOST'] ?? 'www.kissquiet.com.tw'));
define('ORDER_NOTIFY_EMAIL', 'sales@kissquiet.com.tw');

/**
 * 綠界 AIO V5 官方 SHA-256 CheckMacValue 雜湊計算函式
 */
function ecpay_generate_check_mac(array $params, string $hashKey, string $hashIV): string {
    unset($params['CheckMacValue']);
    uksort($params, 'strcasecmp');
    $encoded = 'HashKey=' . $hashKey;
    foreach ($params as $k => $v) {
        $encoded .= '&' . $k . '=' . $v;
    }
    $encoded .= '&HashIV=' . $hashIV;
    $encoded = strtolower(urlencode($encoded));
    // 依綠界規範還原 .NET UrlEncode 特殊字元
    $encoded = str_replace(
        ['%2d', '%5f', '%2e', '%21', '%2a', '%28', '%29'],
        ['-',   '_',   '.',   '!',   '*',   '(',   ')'],
        $encoded
    );
    return strtoupper(hash('sha256', $encoded));
}
