let lastScrollY = window.scrollY;

window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    const loaderBar = document.querySelector('.loader-bar');

    setTimeout(() => {
        loaderBar.style.width = '100%';
    }, 200);

    setTimeout(() => {
        loader.classList.add('loader-hidden');
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('active'));
    }, 1500);

    handleScrollAnimation();
});

window.addEventListener('scroll', handleScrollAnimation);

function handleScrollAnimation() {
    const scrollPos = window.scrollY;
    const header = document.querySelector('header');
    const hero = document.querySelector('.hero');
    const sections = document.querySelectorAll('section, main');
    const navLinks = document.querySelectorAll('.nav-link');

    // Header Sticky
    if (scrollPos > 50) header.classList.add('scrolled');
    else header.classList.remove('scrolled');

    // Hero Fade Out
    if (scrollPos > 400) hero.classList.add('fade-out');
    else hero.classList.remove('fade-out');

    const scrollDescendo = scrollPos > lastScrollY;
    const scrollSubindo = scrollPos < lastScrollY;

    /* =========================
       SOBRE
    ========================= */
    const sobreSection = document.querySelector('#sobre');
    const ferrari = document.querySelector('.reveal-ferrari');
    const textoSobre = document.querySelector('.reveal-text-right');

    if (sobreSection && ferrari && textoSobre) {
        const rectSobre = sobreSection.getBoundingClientRect();
        const sobreVisivel = rectSobre.top < window.innerHeight * 0.75 && rectSobre.bottom > window.innerHeight * 0.25;

        if (sobreVisivel && scrollDescendo) {
            ferrari.classList.remove('reverse');
            textoSobre.classList.remove('hide-text');

            ferrari.classList.add('active');
            textoSobre.classList.add('active');
        }

        if (scrollSubindo && rectSobre.top > 0) {
            ferrari.classList.remove('active');
            textoSobre.classList.remove('active');

            ferrari.classList.add('reverse');
            textoSobre.classList.add('hide-text');
        }
    }

    /* =========================
       SERVIÇOS
    ========================= */
    const servicosSection = document.querySelector('#servicos');
    const servicosTitle = document.querySelector('.reveal-services-title');
    const serviceCards = document.querySelectorAll('.reveal-service-card');

    if (servicosSection && servicosTitle && serviceCards.length) {
        const rectServicos = servicosSection.getBoundingClientRect();
        const servicosVisivel = rectServicos.top < window.innerHeight * 0.80 && rectServicos.bottom > window.innerHeight * 0.20;

        if (servicosVisivel && scrollDescendo) {
            servicosTitle.classList.remove('reverse');
            servicosTitle.classList.add('active');

            serviceCards.forEach(card => {
                card.classList.remove('reverse');
                card.classList.add('active');
            });
        }

        if (scrollSubindo && rectServicos.top > 0) {
            servicosTitle.classList.remove('active');
            servicosTitle.classList.add('reverse');

            serviceCards.forEach(card => {
                card.classList.remove('active');
                card.classList.add('reverse');
            });
        }
    }

        /* =========================
       CONTATO
    ========================= */
    const contatoSection = document.querySelector('#contato');
    const contatoLeft = document.querySelector('.reveal-contact-left');
    const contatoRight = document.querySelector('.reveal-contact-right');

    if (contatoSection && contatoLeft && contatoRight) {
        const rectContato = contatoSection.getBoundingClientRect();

        const contatoVisivel =
            rectContato.top < window.innerHeight * 0.80 &&
            rectContato.bottom > window.innerHeight * 0.20;

        const contatoSaiuPorCima = rectContato.bottom < 0;
        const contatoSaiuPorBaixo = rectContato.top > window.innerHeight;

        if (contatoVisivel) {
            contatoLeft.classList.remove('exit');
            contatoRight.classList.remove('exit');

            contatoLeft.classList.add('active');
            contatoRight.classList.add('active');
        } else {
            contatoLeft.classList.remove('active');
            contatoRight.classList.remove('active');

            if (contatoSaiuPorCima || contatoSaiuPorBaixo) {
                contatoLeft.classList.add('exit');
                contatoRight.classList.add('exit');
            }
        }
    }

    // ScrollSpy
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollPos >= sectionTop - 250) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }
    });

    lastScrollY = scrollPos;
}