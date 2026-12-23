<?php
// =========================================================================
// Kiss Quiet 凱斯克官方商城 — 藍新金流 NewebPay MPG 2.0 設定檔
// =========================================================================
// 【上線設定只要改這裡 4 行】
// 1. 登入藍新金流後台 → 商店管理 → 商店資料設定 → API 串接金鑰
// 2. 將您的 MerchantID（商店代號）、HashKey（32碼）、HashIV（16碼）填入下方
// 3. 正式收款時將 NEWEBPAY_IS_PRODUCTION 改為 true 即可！

define('NEWEBPAY_IS_PRODUCTION', true); // 測試環境：false ｜ 正式上線：true
define('NEWEBPAY_VERSION', '2.0');

if (NEWEBPAY_IS_PRODUCTION) {
    // 藍新金流正式環境
    define('NEWEBPAY_ACTION_URL',  'https://core.newebpay.com/MPG/mpg_gateway');
    define('NEWEBPAY_MERCHANT_ID', 'MS3851409232');
    define('NEWEBPAY_HASH_KEY',    'mswvOTRJeVBk1CTg67z3e4FlfjpuXjMa');
    define('NEWEBPAY_HASH_IV',     'PK2V0A9fJ7TuBzWC');
} else {
    // 藍新金流測試環境（ccore.newebpay.com）
    // 請於藍新測試平台建立測試商店後，填入測試用 MerchantID / HashKey / HashIV
    define('NEWEBPAY_ACTION_URL',  'https://ccore.newebpay.com/MPG/mpg_gateway');
    define('NEWEBPAY_MERCHANT_ID', '請填入藍新測試商店代號_MerchantID');
    define('NEWEBPAY_HASH_KEY',    '請填入藍新測試32碼_HashKey');
    define('NEWEBPAY_HASH_IV',     '請填入藍新測試16碼_HashIV');
}

// 您的正式網域與通知信箱（訂單與付款成功自動同步寄送給三位窗口）
define('SITE_BASE_URL', 'https://' . ($_SERVER['HTTP_HOST'] ?? 'www.kissquiet.com.tw'));
define('ORDER_NOTIFY_EMAIL', 'yvonne@maxux-tech.com, molly@maxux-tech.com, neilson@maxux-tech.com');
define('ORDER_FALLBACK_EMAIL', 'yvonne@maxux-tech.com');

/**
 * 藍新金流 MPG 2.0 AES-256-CBC 加密（產生 TradeInfo）
 */
function newebpay_encrypt(array $data, string $hashKey, string $hashIV): string {
    $queryStr = http_build_query($data);
    $encrypted = openssl_encrypt($queryStr, 'AES-256-CBC', $hashKey, OPENSSL_RAW_DATA, $hashIV);
    return strtolower(bin2hex($encrypted));
}

/**
 * 藍新金流 MPG 2.0 AES-256-CBC 解密（解析回傳 TradeInfo）
 */
function newebpay_decrypt(string $tradeInfoHex, string $hashKey, string $hashIV): ?array {
    $raw = @hex2bin($tradeInfoHex);
    if ($raw === false) return null;
    $decrypted = openssl_decrypt($raw, 'AES-256-CBC', $hashKey, OPENSSL_RAW_DATA, $hashIV);
    if ($decrypted === false) return null;
    $json = json_decode(trim($decrypted), true);
    if (is_array($json)) return $json;
    parse_str($decrypted, $parsed);
    return is_array($parsed) ? $parsed : null;
}

/**
 * 藍新金流 MPG 2.0 SHA-256 驗證碼（產生 TradeSha）
 */
function newebpay_sha256(string $tradeInfoHex, string $hashKey, string $hashIV): string {
    $raw = "HashKey={$hashKey}&{$tradeInfoHex}&HashIV={$hashIV}";
    return strtoupper(hash('sha256', $raw));
}
