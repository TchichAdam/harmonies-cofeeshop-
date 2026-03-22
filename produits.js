document.querySelectorAll('.product-card').forEach(card => {
    const minusBtn = card.querySelector('.minus');
    const plusBtn = card.querySelector('.plus');
    const qtySpan = card.querySelector('.qty');
    const addToCartBtn = card.querySelector('.add-to-cart');
    const productName = card.querySelector('h3').textContent;

    minusBtn.addEventListener('click', () => {
        let qty = parseInt(qtySpan.textContent);
        if (qty > 1) qtySpan.textContent = qty - 1;
    });

    plusBtn.addEventListener('click', () => {
        let qty = parseInt(qtySpan.textContent);
        qtySpan.textContent = qty + 1;
    });

    addToCartBtn.addEventListener('click', () => {
        const priceText = card.querySelector('b p').textContent;
        const price = parseFloat(priceText.replace('DH', '').trim());
        const qty = parseInt(qtySpan.textContent);

        const product = {
            nom: productName,
            prix: price,
            quantite: qty
        };

        let panier = JSON.parse(localStorage.getItem('panier')) || [];

        // Check if product already exists
        const existingProductIndex = panier.findIndex(p => p.nom === product.nom);

        if (existingProductIndex > -1) {
            panier[existingProductIndex].quantite += qty;
        } else {
            panier.push(product);
        }

        localStorage.setItem('panier', JSON.stringify(panier));

        alert(`Vous avez ajouté ${qty} × ${productName} au panier`);
    });
});