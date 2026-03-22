<?php session_start();
?>
<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Panier - Harmonies Streets & Flavors</title>
<link rel="stylesheet" href="panier.css">
</head>
<body>

<nav class="navbar">
    <div class="logo">Harmonies Streets & Flavors</div>
    <ul class="nav-links">
        <li><a href="index.php">Accueil</a></li>
        <li><a href="produits.php">Produits</a></li>
        <li><a class="active" href="panier.php">Panier</a></li>
        <li><a href="blog.php">Blog</a></li>
        <li><a href="contact.php">Contact</a></li>
    </ul>
</nav>

<section class="panier-section">
    <h1>Votre Panier</h1>
    <div id="panier-container"></div>
</section>

<script src="panier.js"></script>
</body>
</html>
