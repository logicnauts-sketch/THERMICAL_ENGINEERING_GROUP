// =========================================================
// SERVICIOS | THERMICAL ENGINEERING GROUP SRL
// Animaciones sobrias para página de servicios
// =========================================================

(function () {
    function initServiciosPage() {
        const serviciosPage = document.querySelector(".servicios-page");

        if (!serviciosPage) return;

        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const revealElements = serviciosPage.querySelectorAll(`
            .servicios-hero__content,
            .servicios-hero__panel,
            .servicios-section-header,
            .servicio-card,
            .servicios-process-grid article,
            .servicios-sectors-grid div,
            .servicios-cta__content,
            .servicios-cta__button
        `);

        revealElements.forEach((element, index) => {
            element.classList.add("servicios-reveal");
            element.style.transitionDelay = `${Math.min(index * 45, 240)}ms`;
        });

        if (prefersReducedMotion || !("IntersectionObserver" in window)) {
            revealElements.forEach((element) => {
                element.classList.add("is-visible");
            });
        } else {
            const observer = new IntersectionObserver(
                (entries, currentObserver) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;

                        entry.target.classList.add("is-visible");
                        currentObserver.unobserve(entry.target);
                    });
                },
                {
                    threshold: 0.12,
                    rootMargin: "0px 0px -40px 0px"
                }
            );

            revealElements.forEach((element) => {
                const rect = element.getBoundingClientRect();
                const isAlreadyVisible = rect.top < window.innerHeight * 0.92;

                if (isAlreadyVisible) {
                    element.classList.add("is-visible");
                } else {
                    observer.observe(element);
                }
            });
        }

        const hero = serviciosPage.querySelector(".servicios-hero");

        if (hero && !hero.dataset.heroReady && !prefersReducedMotion) {
            hero.dataset.heroReady = "true";

            let ticking = false;

            function updateHeroBackground() {
                const scrollY = window.scrollY || window.pageYOffset;
                const movement = Math.min(scrollY * 0.07, 24);

                hero.style.backgroundPosition = `center calc(50% + ${movement}px)`;
                ticking = false;
            }

            window.addEventListener(
                "scroll",
                () => {
                    if (!ticking) {
                        window.requestAnimationFrame(updateHeroBackground);
                        ticking = true;
                    }
                },
                { passive: true }
            );
        }

        const cards = serviciosPage.querySelectorAll(`
            .servicio-card,
            .servicios-process-grid article,
            .servicios-sectors-grid div
        `);

        cards.forEach((card) => {
            if (card.dataset.cardReady) return;

            card.dataset.cardReady = "true";

            card.addEventListener("mouseenter", () => {
                card.style.transform = "translateY(-6px)";
            });

            card.addEventListener("mouseleave", () => {
                card.style.transform = "";
            });
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initServiciosPage);
    } else {
        initServiciosPage();
    }

    window.addEventListener("pageshow", initServiciosPage);
})();