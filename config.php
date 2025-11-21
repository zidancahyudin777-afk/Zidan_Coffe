<?php
$servername = "localhost";
$username = "root"; // Default XAMPP
$password = "";    // Default XAMPP
$dbname = "zidan_coffe"; // <-- Ganti menjadi ini

try {
    $pdo = new PDO("mysql:host=$servername;dbname=$dbname", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    // echo "Connected successfully"; // Hapus komentar jika ingin debug koneksi
} catch(PDOException $e) {
    die("Connection failed: " . $e->getMessage());
}
?>