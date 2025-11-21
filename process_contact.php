<?php
require_once 'config.php'; // Sertakan file konfigurasi

header('Content-Type: application/json'); // Set header untuk response JSON

// Ambil data JSON dari body request
$input = json_decode(file_get_contents('php://input'), true);

if ($input) {
    $name = $input['name'];
    $email = $input['email'];
    $message = $input['message'];

    // Persiapkan statement SQL
    $stmt = $pdo->prepare("INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)");

    // Eksekusi statement dengan data dari form
    if ($stmt->execute([$name, $email, $message])) {
        echo json_encode(['status' => 'success', 'message' => 'Pesan berhasil dikirim.']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Gagal mengirim pesan.']);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'Data tidak valid.']);
}
?>