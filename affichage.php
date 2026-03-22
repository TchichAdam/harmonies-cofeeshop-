<?php
$produits = include "recuperation.php";

foreach ($produits as $p) {
   $imgName = !empty($p['photo']) ? $p['photo'] : 'default.jpg';
    echo "
    <div class='product-card'>
    <h2>{$p['categorie']}</h2>
    <img src='image/{$imgName}' alt='{$p['nom']}' class='card-img'>
        <h3>{$p['nom']}</h3>
       <b> <p>{$p['prix']} DH</p> </b>
       
        <p>{$p['description']}</p>
    <div class='qty-container'>
        <button class='minus'>-</button>
        <span class='qty'>1</span>
        <button class='plus'>+</button>
    </div>

    <button class='add-to-cart'>Ajouter au panier</button>

</div>
";
}
?>