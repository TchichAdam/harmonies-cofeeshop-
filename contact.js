// Formulaire principal
const form = document.getElementById("contactForm");
const successMsg = document.querySelector(".success-message");
form.addEventListener("submit", function(e){
    e.preventDefault();
    successMsg.style.display = "block";
    form.reset();
    setTimeout(()=> successMsg.style.display="none", 3000);
});

// Chat flottant
const chatBtn = document.getElementById("chatBtn");
const chatBox = document.getElementById("chatBox");
chatBtn.addEventListener("click", () => {
    chatBox.style.display = chatBox.style.display === "flex" ? "none" : "flex";
});

// Chatbot automatique
const chatForm = document.getElementById("chatForm");
const chatMessages = document.getElementById("chatMessages");

// Réponses automatiques simples
const botResponses = [
    "Bonjour ! Comment puis-je vous aider ?",
    "Merci pour votre message, nous vous répondrons bientôt.",
    "Nous avons bien reçu votre demande.",
    "Notre équipe reviendra vers vous rapidement !"
];

chatForm.addEventListener("submit", function(e){
    e.preventDefault();
    const userMsg = chatForm.querySelector('input').value;
    if(!userMsg) return;
    // Message utilisateur
    const userDiv = document.createElement("div");
    userDiv.textContent = "Vous: " + userMsg;
    userDiv.style.marginBottom = "5px";
    userDiv.style.fontWeight = "600";
    chatMessages.appendChild(userDiv);
    chatForm.reset();

    // Réponse automatique
    const botDiv = document.createElement("div");
    botDiv.textContent = "Bot: " + botResponses[Math.floor(Math.random()*botResponses.length)];
    botDiv.style.marginBottom = "10px";
    chatMessages.appendChild(botDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
});
