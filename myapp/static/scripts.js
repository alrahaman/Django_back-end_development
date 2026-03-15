// JavaScript Document

/*
TemplateMo 596 Electric Xtra
https://templatemo.com/tm-596-electric-xtra
*/

(function () {
    function createParticles() {
        const particlesContainer = document.getElementById("particles");
        if (!particlesContainer) return;

        const particleCount = 30;
        for (let i = 0; i < particleCount; i += 1) {
            const particle = document.createElement("div");
            particle.className = "particle";
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.animationDelay = `${Math.random() * 15}s`;
            particle.style.animationDuration = `${Math.random() * 10 + 15}s`;

            if (Math.random() > 0.5) {
                particle.style.background = "#00B2FF";
            }

            particlesContainer.appendChild(particle);
        }
    }

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            menuToggle.classList.toggle("active");
            navLinks.classList.toggle("active");
        });

        document.querySelectorAll(".nav-links a").forEach((link) => {
            link.addEventListener("click", () => {
                menuToggle.classList.remove("active");
                navLinks.classList.remove("active");
            });
        });
    }

    const navItems = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section[id]");

    function setActiveByPath() {
        if (!navItems.length) return;

        const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
        navItems.forEach((item) => {
            const itemPath = new URL(item.href, window.location.origin).pathname.replace(/\/+$/, "") || "/";
            item.classList.toggle("active", itemPath === currentPath);
        });
    }

    function setActiveByScroll() {
        if (!navItems.length || !sections.length) return;

        const scrollPosition = window.pageYOffset + 120;
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                const currentNav = document.querySelector(`.nav-link[href="#${section.id}"]`);
                if (currentNav) {
                    navItems.forEach((item) => item.classList.remove("active"));
                    currentNav.classList.add("active");
                }
            }
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (event) => {
            const href = anchor.getAttribute("href");
            const target = href ? document.querySelector(href) : null;
            if (!target) return;

            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        });
    });

    const tabs = document.querySelectorAll(".tab-item");
    const panels = document.querySelectorAll(".content-panel");

    if (tabs.length && panels.length) {
        tabs.forEach((tab) => {
            tab.addEventListener("click", () => {
                const tabId = tab.getAttribute("data-tab");
                const activePanel = tabId ? document.getElementById(tabId) : null;
                if (!activePanel) return;

                tabs.forEach((item) => item.classList.remove("active"));
                panels.forEach((panel) => panel.classList.remove("active"));
                tab.classList.add("active");
                activePanel.classList.add("active");
            });
        });
    }

    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            alert("Message sent! We'll get back to you soon.");
            this.reset();
        });
    }

    const textSets = document.querySelectorAll(".text-set");
    let currentIndex = 0;
    let isAnimating = false;

    function wrapTextInSpans(element) {
        if (!element) return;

        const text = element.textContent || "";
        element.innerHTML = text
            .split("")
            .map((char, index) => `<span class="char" style="animation-delay: ${index * 0.05}s">${char === " " ? "&nbsp;" : char}</span>`)
            .join("");
    }

    function animateTextIn(textSet) {
        if (!textSet) return;

        const glitchText = textSet.querySelector(".glitch-text");
        const subtitle = textSet.querySelector(".subtitle");
        if (!glitchText) return;

        wrapTextInSpans(glitchText);
        glitchText.setAttribute("data-text", glitchText.textContent || "");

        if (subtitle) {
            setTimeout(() => {
                subtitle.classList.add("visible");
            }, 800);
        }
    }

    function animateTextOut(textSet) {
        if (!textSet) return;

        const chars = textSet.querySelectorAll(".char");
        const subtitle = textSet.querySelector(".subtitle");

        chars.forEach((char, index) => {
            char.style.animationDelay = `${index * 0.02}s`;
            char.classList.add("out");
        });

        if (subtitle) subtitle.classList.remove("visible");
    }

    function rotateText() {
        if (isAnimating || textSets.length < 2) return;

        isAnimating = true;
        const currentSet = textSets[currentIndex];
        const nextIndex = (currentIndex + 1) % textSets.length;
        const nextSet = textSets[nextIndex];

        animateTextOut(currentSet);
        setTimeout(() => {
            if (currentSet) currentSet.classList.remove("active");
            if (nextSet) {
                nextSet.classList.add("active");
                animateTextIn(nextSet);
            }
            currentIndex = nextIndex;
            isAnimating = false;
        }, 600);
    }

    if (textSets.length) {
        textSets[0].classList.add("active");
        animateTextIn(textSets[0]);

        setTimeout(() => {
            setInterval(rotateText, 5000);
        }, 4000);

        setInterval(() => {
            document.querySelectorAll(".glitch-text").forEach((text) => {
                if (Math.random() > 0.95) {
                    text.style.animation = "none";
                    setTimeout(() => {
                        text.style.animation = "";
                    }, 200);
                }
            });
        }, 3000);
    }

    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (navbar) {
            navbar.classList.toggle("scrolled", window.scrollY > 50);
        }
        setActiveByScroll();
    });

    setActiveByPath();
    setActiveByScroll();
    createParticles();
})();
