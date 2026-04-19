document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.page-section');
    const header = document.querySelector('header');
    
    // Змінні для відстеження скролу
    let lastScrollY = window.scrollY;
    let ticking = false;

    // Функція для керування видимістю шапки при скролі
    const handleScroll = () => {
        const currentScrollY = window.scrollY;
        
        // Якщо скролимо вниз і не в самому верху
        if (currentScrollY > lastScrollY && currentScrollY > 50) {
            // Ховаємо шапку
            header.classList.add('header-hidden');
        } 
        // Якщо скролимо вгору
        else if (currentScrollY < lastScrollY) {
            // Показуємо шапку
            header.classList.remove('header-hidden');
        }
        
        lastScrollY = currentScrollY;
        ticking = false;
    };

    // Оптимізований обробник події scroll
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                handleScroll();
            });
            ticking = true;
        }
    });

    // Функція для анімації появи карток
    const animateCards = () => {
        const cards = document.querySelectorAll('.glass-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(24px)';
            card.style.transition = `opacity 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1) ${index * 0.08}s, transform 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1) ${index * 0.08}s`;
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });
            
            observer.observe(card);
        });
    };

    // Навігація між секціями
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('data-target');
            if (!targetId) return;
            
            e.preventDefault();
            
            links.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            sections.forEach(s => {
                s.classList.remove('active');
                if(s.id === targetId) s.classList.add('active');
            });

            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            setTimeout(() => {
                const newCards = document.querySelector('.page-section.active').querySelectorAll('.glass-card');
                newCards.forEach((card, idx) => {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(24px)';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, idx * 80);
                });
            }, 150);
        });
    });

    // Анімація для головної сторінки
    const animateHero = () => {
        const heroTitle = document.querySelector('.hero-left h1');
        const heroTexts = document.querySelectorAll('.hero-text p');
        const shapes = document.querySelectorAll('.shape');
        
        if (heroTitle) {
            heroTitle.style.opacity = '0';
            heroTitle.style.transform = 'translateX(-35px)';
            heroTitle.style.transition = 'opacity 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1), transform 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1)';
            setTimeout(() => {
                heroTitle.style.opacity = '1';
                heroTitle.style.transform = 'translateX(0)';
            }, 100);
        }
        
        heroTexts.forEach((text, idx) => {
            text.style.opacity = '0';
            text.style.transform = 'translateX(-30px)';
            text.style.transition = `opacity 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1) ${0.15 + idx * 0.1}s, transform 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1) ${0.15 + idx * 0.1}s`;
            setTimeout(() => {
                text.style.opacity = '1';
                text.style.transform = 'translateX(0)';
            }, 200 + idx * 80);
        });
        
        shapes.forEach((shape, idx) => {
            shape.style.opacity = '0';
            shape.style.transform = 'scale(0.7)';
            shape.style.transition = `opacity 0.5s ease ${idx * 0.08}s, transform 0.5s ease ${idx * 0.08}s`;
            setTimeout(() => {
                shape.style.opacity = '1';
                shape.style.transform = 'scale(1)';
            }, 300);
        });
    };

    // Ініціалізація
    const init = () => {
        const activeSection = document.querySelector('.page-section.active');
        if (activeSection.id === 'home') {
            animateHero();
        } else {
            const cards = activeSection.querySelectorAll('.glass-card');
            cards.forEach((card, idx) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(24px)';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, idx * 80);
            });
        }
        animateCards();
    };

    init();

    // Спостерігач для карток при скролі
    const observerForScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && (entry.target.style.opacity === '0' || !entry.target.style.opacity)) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.glass-card').forEach(card => {
        observerForScroll.observe(card);
    });
});