/* ================= PARTICLES ================= */
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

for (let i = 0; i < 80; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 3,
        dx: (Math.random() - 0.5),
        dy: (Math.random() - 0.5)
    });
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ff004f";

    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });

    requestAnimationFrame(animateParticles);
}

animateParticles();

/* ================= SCROLL PROGRESS BAR ================= */
window.addEventListener("scroll", () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / scrollHeight) * 100;
    document.querySelector(".progress-bar").style.width = progress + "%";
});

/* ================= FADE IN SECTIONS ================= */
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.2 });

sections.forEach(section => {
    observer.observe(section);
});

/* ================= COUNTER ANIMATION ================= */
const counters = document.querySelectorAll(".highlight h3");

const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            let target = parseInt(entry.target.innerText);
            let count = 0;
            let increment = target / 100;

            let update = setInterval(() => {
                count += increment;
                if (count >= target) {
                    entry.target.innerText = target + "+";
                    clearInterval(update);
                } else {
                    entry.target.innerText = Math.floor(count);
                }
            }, 20);
        }
    });
});

counters.forEach(counter => {
    counterObserver.observe(counter);
});

/* ================= FAN VOTE ================= */
function vote(player) {
    document.getElementById("result").innerText =
        "🔥 You voted for " + player + "!";
}