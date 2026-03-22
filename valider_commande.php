<?php
header('Content-Type: application/json');

try {
    $pdo = new PDO("mysql:host=localhost;dbname=mywebsite;charset=utf8", "root", "");
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $input = json_decode(file_get_contents('php://input'), true);

    if (!$input || !isset($input['panier']) || !isset($input['total'])) {
        throw new Exception("Données invalides.");
    }

    $panierItems = $input['panier'];
    $panierString = "";
    foreach ($panierItems as $item) {
        $panierString .= "- " . $item['nom'] . " (x" . $item['quantite'] . ") : " . ($item['prix'] * $item['quantite']) . " DH\n";
    }
    $panier = trim($panierString);
    
    $total = $input['total'];

    $stmt = $pdo->prepare("INSERT INTO commandes (produits, total) VALUES (:produits, :total)");
    $stmt->execute(['produits' => $panier, 'total' => $total]);

    echo json_encode(['success' => true]);

} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>