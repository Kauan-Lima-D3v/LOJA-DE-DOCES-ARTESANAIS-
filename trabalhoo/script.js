// 1. Loader (Movi para o topo para garantir prioridade)
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
                document.body.style.overflow = 'auto';
            }, 500);
        }
    }, 1000);
});

// 2. Configuração do Scroll Reveal (Com verificação de segurança)
if (typeof ScrollReveal !== 'undefined') {
    const sr = ScrollReveal({
        origin: 'top',
        distance: '60px',
        duration: 2000,
        delay: 200,
        reset: false
    });

    sr.reveal('.hero-text', { origin: 'left' });
    sr.reveal('.hero-img', { origin: 'right' });
    sr.reveal('.about-img', { delay: 400 });
    sr.reveal('.about-text', { origin: 'right' });
    sr.reveal('.card', { interval: 200 });
    sr.reveal('.p-item', { interval: 200 });
}

// 3. Header funcional
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (header) {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        } else {
            header.style.background = 'rgba(249, 244, 239, 0.9)';
        }
    }
});

// 4. Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});