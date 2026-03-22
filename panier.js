// Afficher le panier
function afficherPanier() {
    const container = document.getElementById('panier-container');
    const panier = JSON.parse(localStorage.getItem('panier')) || [];
    container.innerHTML = '';

    if (panier.length === 0) {
        container.innerHTML = '<p>Votre panier est vide.</p>';
        return;
    }

    let html = '<table class="panier-table">';
    html += '<thead><tr><th>Produit</th><th>Prix</th><th>Quantité</th><th>Total</th></tr></thead><tbody>';

    let totalGeneral = 0;
    panier.forEach(item => {
        const total = item.prix * item.quantite;
        totalGeneral += total;
        html += `<tr>
                    <td>${item.nom}</td>
                    <td>${item.prix} DH</td>
                    <td>${item.quantite}</td>
                    <td>${total} DH</td>
                 </tr>`;
    });

    html += `</tbody></table>`;
    html += `<h2>Total Général: ${totalGeneral} DH</h2>`;
    html += `<div class="cart-actions">
                <button id="btn-vider" class="btn-empty">Vider le panier</button>
                <button id="btn-valider" class="btn-checkout">Valider la commande</button>
             </div>`;

    container.innerHTML = html;

    document.getElementById('btn-vider').addEventListener('click', () => {
        localStorage.removeItem('panier');
        afficherPanier();
    });

    document.getElementById('btn-valider').addEventListener('click', () => {
        validerCommande(panier, totalGeneral);
    });
}

function validerCommande(panier, total) {
    if (!confirm("Voulez-vous confirmer votre commande ?")) return;

    fetch('valider_commande.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ panier: panier, total: total })
    })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('Commande validée avec succès !');
                localStorage.removeItem('panier');
                afficherPanier();
            } else {
                alert('Erreur lors de la commande : ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Une erreur est survenue.');
        });
}

// Afficher le panier au chargement
afficherPanier();