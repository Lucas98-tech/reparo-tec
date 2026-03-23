document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Captura os valores (você pode enviar para uma API depois)
    const name = document.getElementById('name').value;
    
    alert(`Obrigado, ${name}! Recebemos sua mensagem e entraremos em contato em breve.`);
    
    // Limpa o formulário
    this.reset();
});

// Rolagem suave para os links do menu
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const section = document.querySelector(this.getAttribute('href'));
        section.scrollIntoView({ behavior: 'smooth' });
    });
});