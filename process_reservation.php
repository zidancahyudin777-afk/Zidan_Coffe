<?php
require_once 'config.php';

header('Content-Type: application/json');

// DEBUG: Simpan request ke file log
file_put_contents('debug.log', print_r($_POST, true) . "\n\n", FILE_APPEND);

$input = json_decode(file_get_contents('php://input'), true);

if ($input) {
    $name = $input['name'];
    $date = $input['date'];
    $time = $input['time'];
    $people = $input['people'];
    $phone = $input['phone'];
    $orderList = $input['orderList'];
    $orderTotal = $input['orderTotal'];

    // DEBUG: Tampilkan data yang diterima
    error_log("Data diterima: " . print_r($input, true));

    $stmt = $pdo->prepare("INSERT INTO reservations (name, date, time, people, phone, order_list, order_total) VALUES (?, ?, ?, ?, ?, ?, ?)");

    if ($stmt->execute([$name, $date, $time, $people, $phone, $orderList, $orderTotal])) {
        echo json_encode(['status' => 'success', 'message' => 'Reservasi berhasil disimpan.']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Gagal menyimpan reservasi.']);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'Data tidak valid.']);
}
?>