
document.addEventListener("DOMContentLoaded", () => {

    const $ = (selector) => document.querySelector(selector);

    // INTRO
    const startBtn = $("#startBtn");
    const intro = $("#intro");
    const mainContent = $("#mainContent");

    if (startBtn) {
        startBtn.addEventListener("click", () => {
            intro.classList.add("hidden");

            setTimeout(() => {
                mainContent.classList.add("visible");
            }, 450);
        });
    }

    // GIFT
    const giftBtn = $("#giftBtn");
    const giftMessage = $("#giftMessage");

    if (giftBtn && giftMessage) {
        giftBtn.addEventListener("click", () => {
            giftMessage.classList.toggle("show");

            giftBtn.textContent =
                giftMessage.classList.contains("show")
                    ? "بستن هدیه"
                    : "باز کردن هدیه";
        });
    }

    // SECRET EASTER EGG
    const secretStar = $("#secretStar");
    const secretModal = $("#secretModal");
    const closeModal = $("#closeModal");

    let secretClicks = 0;

    if (secretStar && secretModal) {
        secretStar.addEventListener("click", () => {
            secretClicks++;

            secretStar.classList.add("clicked");

            setTimeout(() => {
                secretStar.classList.remove("clicked");
            }, 250);

            if (secretClicks >= 5) {
                secretModal.classList.add("active");
                secretClicks = 0;
            }
        });
    }

    // CLOSE SECRET MODAL
    if (closeModal && secretModal) {
        closeModal.addEventListener("click", () => {
            secretModal.classList.remove("active");
        });

        secretModal.addEventListener("click", (event) => {
            if (event.target === secretModal) {
                secretModal.classList.remove("active");
            }
        });
    }

    // PARTICLES BACKGROUND
    const canvas = $("#particles");

    if (canvas) {
        const ctx = canvas.getContext("2d");

        let particles = [];

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.35;
                this.speedY = (Math.random() - 0.5) * 0.35;
                this.opacity = Math.random() * 0.5 + 0.2;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x < 0) this.x = canvas.width;
                if (this.x > canvas.width) this.x = 0;

                if (this.y < 0) this.y = canvas.height;
                if (this.y > canvas.height) this.y = 0;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

                ctx.fillStyle =
                    `rgba(224, 181, 103, ${this.opacity})`;

                ctx.fill();
            }
        }

        for (let i = 0; i < 75; i++) {
            particles.push(new Particle());
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach((particle) => {
                particle.update();
                particle.draw();
            });

            requestAnimationFrame(animateParticles);
        }

        animateParticles();
    }

    // REVEAL SECTIONS ON SCROLL
    const sections = document.querySelectorAll(".section");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("revealed");
                    }
                });
            },
            {
                threshold: 0.12
            }
        );

        sections.forEach((section) => {
            observer.observe(section);
        });
    } else {
        sections.forEach((section) => {
            section.classList.add("revealed");
        });
    }

});
