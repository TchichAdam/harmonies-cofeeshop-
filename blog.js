const articles = [
  {title:"5 Recettes pour un Latte Parfait", excerpt:"Découvrez nos astuces pour un latte crémeux et savoureux.", img:"type/aya.jpg", badge:"Nouveau", category:"Boissons"},
  {title:"Energy Balls Maison", excerpt:"Des snacks sains et rapides pour vos pauses.", img:"type/arwa.jpg", badge:"Populaire", category:"Sweets"},
  {title:"Golden Latte : Bienfaits & Recette", excerpt:"Le mélange doré qui booste votre journée.", img:"type/adam.jpg", badge:"Nouveau", category:"Boissons"},
  {title:"Banana Bread Moelleux", excerpt:"Recette facile et gourmande pour tous les jours.", img:"type/aya.jpg", badge:"À la une", category:"Sweets"},
];

const container = document.getElementById("articlesContainer");

articles.forEach(article=>{
  const card = document.createElement("div");
  card.classList.add("article-card");
  card.innerHTML=`
    <img src="${article.img}" alt="${article.title}">
    <div class="article-content">
      <h3>${article.title}</h3>
      <p>${article.excerpt}</p>
    </div>
    <div class="badge">${article.badge}</div>
  `;
  container.appendChild(card);
});
