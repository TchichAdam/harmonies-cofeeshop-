<?php
$pdo = new PDO("mysql:host=localhost;dbname=mywebsite;charset=utf8", "root", "");

$sql = "SELECT * FROM produits";
$stmt = $pdo->prepare($sql);
$stmt->execute();

$produits = $stmt->fetchAll(PDO::FETCH_ASSOC);

return $produits;
?>