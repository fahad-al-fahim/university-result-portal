// Menu Section
const hamburger = document.getElementById('hamburger');
const menu = document.querySelector('.menu');
const dropdowns = document.querySelectorAll('.dropdown');

hamburger.addEventListener('click', () => {
    menu.classList.toggle('active');
});

dropdowns.forEach(dropdown => {
    dropdown.addEventListener('click', function (e) {
        if (window.innerWidth <= 1200) {


            if (e.target.closest('a')) {
                const subMenu = this.querySelector('.mega-menu');
                if (subMenu) {
                    e.preventDefault();
                    this.classList.toggle('open');
                }
            }
        }
    });
});

function toggleMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('show');
}
// Menu Sectionm Ends



// Scroll Animation
const observerOptions = {
    threshold: 0.2
};

const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;

            if (target.classList.contains('events-grid') ||
                target.classList.contains('notice-list') ||
                target.classList.contains('message-container')) {

                const children = target.children;
                Array.from(children).forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('show');
                    }, index * 400);
                });
            }

            else {
                target.classList.add('show');
            }

            observer.unobserve(target);
        }
    });
}, observerOptions);

const elementsToWatch = [
    '.about-media',
    '.about-content',
    '.events-grid',
    '.notice-list',
    '.message-container'
];

elementsToWatch.forEach(selector => {
    const el = document.querySelector(selector);
    if (el) sectionObserver.observe(el);
});
// Scroll Animation Ends



// Counter
const animateCounter = (el) => {
    const target = +el.getAttribute('data-target');
    const duration = +el.getAttribute('data-duration');
    let startTime = null;

    const step = (currentTime) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const currentNum = Math.floor(progress * target);
        el.innerText = currentNum.toLocaleString();

        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            el.innerText = target.toLocaleString() + "+";
        }
    };

    window.requestAnimationFrame(step);
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(counter => observer.observe(counter));
// Counter Ends