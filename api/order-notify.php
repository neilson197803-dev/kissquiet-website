<?php
// =========================================================================
// Kiss Quiet 官方商城 — 自動訂單即時通知模組（同時推播 3 人手機 LINE + Email）
// 完全不需提供後台密碼！只需填入 LINE Messaging API Token 與 3 位接收者 ID。
// =========================================================================

define('LINE_CHANNEL_ACCESS_TOKEN', ''); // LINE Developers Messaging API Channel Access Token

// 可同時推播給 3 位（或以上）負責人／業務／倉管手機 LINE User ID
define('LINE_NOTIFY_TARGET_IDS', [
    'Uxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx1', // 接收者 1（例：老闆）
    'Uxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx2', // 接收者 2（例：業務窗口）
    'Uxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx3', // 接收者 3（例：倉管出貨）
]);

// 同時寄送 Email 通知的 3 組信箱（留空者自動略過）
define('ORDER_NOTIFY_EMAILS', [
    'yvonne@maxux-tech.com',
    'molly@maxux-tech.com',
    'neilson@maxux-tech.com',
]);

/**
 * 新訂單／付款完成時，同時透過 Email 與 LINE Multicast 一次推播給 3 人手機
 */
function kq_send_order_notification(string $title, array $order): void {
    $lines = [
        "【{$title}】",
        "訂單編號：{$order['order_no']}",
        "訂購金額：NT$" . number_format((int)($order['amount'] ?? 0)),
        "付款方式：{$order['payment']}",
        "訂購品項：{$order['items']}",
        "收件人：{$order['name']}（{$order['phone']}）",
        "信箱：{$order['email']}",
        "地址／門市：{$order['address']}",
        "時間：" . ($order['time'] ?? date('Y-m-d H:i:s')),
    ];
    $body = implode("\n", $lines);

    // 1. 同時寄送 Email 給所有已設定的收件人
    $emails = array_values(array_filter(ORDER_NOTIFY_EMAILS, fn($e) => trim($e) !== ''));
    if (!empty($emails)) {
        $to = implode(', ', $emails);
        $subject = '=?UTF-8?B?' . base64_encode("Kiss Quiet {$title} - {$order['order_no']}") . '?=';
        $headers = "From: no-reply@kissquiet.com.tw\r\nContent-Type: text/plain; charset=UTF-8\r\n";
        @mail($to, $subject, $body, $headers);
    }

    // 2. 使用 LINE Multicast API 一次同步推播給 3 支手機（或公司群組）
    $validIds = array_values(array_filter(LINE_NOTIFY_TARGET_IDS, fn($id) => $id !== '' && !str_starts_with($id, 'Uxxxx')));
    if (LINE_CHANNEL_ACCESS_TOKEN !== '' && !empty($validIds)) {
        $payload = json_encode([
            'to'       => $validIds,
            'messages' => [['type' => 'text', 'text' => $body]],
        ], JSON_UNESCAPED_UNICODE);

        $ch = curl_init('https://api.line.me/v2/bot/message/multicast');
        curl_setopt_array($ch, [
            CURLOPT_POST           => true,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT        => 6,
            CURLOPT_HTTPHEADER     => [
                'Content-Type: application/json',
                'Authorization: Bearer ' . LINE_CHANNEL_ACCESS_TOKEN,
            ],
            CURLOPT_POSTFIELDS     => $payload,
        ]);
        @curl_exec($ch);
        @curl_close($ch);
    }
}
