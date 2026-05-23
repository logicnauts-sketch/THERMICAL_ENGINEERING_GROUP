// =========================================================
// HOME | THERMICAL ENGINEERING GROUP SRL
// Animaciones sobrias para landing industrial
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
    const homePage = document.querySelector(".home-page");

    if (!homePage) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // =====================================================
    // REVEAL ON SCROLL
    // =====================================================

    const revealElements = homePage.querySelectorAll("[data-reveal]");

    if (prefersReducedMotion) {
        revealElements.forEach((element) => {
            element.classList.add("is-visible");
        });
    } else if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;

                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                });
            },
            {
                threshold: 0.14,
                rootMargin: "0px 0px -50px 0px"
            }
        );

        revealElements.forEach((element, index) => {
            const delay = Math.min(index * 45, 260);
            element.style.transitionDelay = `${delay}ms`;
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach((element) => {
            element.classList.add("is-visible");
        });
    }

    // =====================================================
    // EFECTO SUTIL EN HERO
    // =====================================================

    const hero = homePage.querySelector("[data-home-hero]");
    let ticking = false;

    const updateHeroMovement = () => {
        if (!hero || prefersReducedMotion) return;

        const scrollY = window.scrollY || window.pageYOffset;
        const movement = Math.min(scrollY * 0.08, 28);

        hero.style.backgroundPosition = `center calc(50% + ${movement}px)`;

        ticking = false;
    };

    if (hero && !prefersReducedMotion) {
        window.addEventListener(
            "scroll",
            () => {
                if (!ticking) {
                    window.requestAnimationFrame(updateHeroMovement);
                    ticking = true;
                }
            },
            { passive: true }
        );
    }

    // =====================================================
    // INTERACCIÓN SOBRIA EN TARJETAS DE SERVICIOS
    // =====================================================

    const serviceCards = homePage.querySelectorAll(".home-service-card");

    serviceCards.forEach((card) => {
        card.addEventListener("mouseenter", () => {
            serviceCards.forEach((item) => {
                if (item !== card) {
                    item.style.opacity = "0.72";
                }
            });
        });

        card.addEventListener("mouseleave", () => {
            serviceCards.forEach((item) => {
                item.style.opacity = "1";
            });
        });
    });

    // =====================================================
    // MICRO EFECTO EN SECTORES
    // =====================================================

    const sectorItems = homePage.querySelectorAll(".home-sector-item");

    sectorItems.forEach((item) => {
        item.addEventListener("mouseenter", () => {
            item.style.transform = "translateY(-4px)";
        });

        item.addEventListener("mouseleave", () => {
            item.style.transform = "";
        });
    });

    // =====================================================
    // SCROLL SUAVE PARA LINKS INTERNOS
    // =====================================================

    const internalLinks = homePage.querySelectorAll('a[href^="#"]');

    internalLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start"
            });
        });
    });
});