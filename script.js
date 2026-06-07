// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", e => {
        e.preventDefault();

        const target = document.querySelector(anchor.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


// Scroll animation (professional reveal effect)
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(".card, .project").forEach(el => {
    el.classList.add("hidden");
    observer.observe(el);
});


// Console branding (developer touch)
console.log(
    "%cYohannes Portfolio Loaded 🚀",
    "color:#06b6d4;font-size:14px;font-weight:bold;"
);