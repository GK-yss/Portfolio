/*=========Navbar Scroll===========*/
document.addEventListener("DOMContentLoaded", function () {
    const navbar = document.getElementById("header");
    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });
});

/*========== scroll sections active link ==========*/
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');
        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
            updateSectionIndicator(id);
            updateSceneLabel(id);
        };
    });
};

/*========== Typing animation ==========*/
var typed = new Typed(".text", {
    strings: [
        "Terminal Operations",
        "Maintenance & Repair",
        "Digital Innovation",
        "Loading Rack Control",
        "Tank Farm Management"
    ],
    typeSpeed: 80,
    backSpeed: 60,
    backDelay: 1500,
    loop: true
});

/*========== Go top icon ==========*/
const toTop = document.querySelector(".top");
window.addEventListener("scroll", () => {
    if (window.pageYOffset > 100) { toTop.classList.add("active"); }
    else { toTop.classList.remove("active"); }
});

/*========== Scroll Reveal ==========*/
document.addEventListener('DOMContentLoaded', function () {
    const cards = document.querySelectorAll('.reveal');
    function checkScroll() {
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.85) {
                card.style.opacity = 1;
                card.style.transform = 'translateY(0)';
            }
        });
    }
    checkScroll();
    window.addEventListener('scroll', checkScroll);
});

/*========== Section Indicator ==========*/
function updateSectionIndicator(activeId) {
    const dots = document.querySelectorAll('.indicator-dot');
    dots.forEach(dot => {
        dot.classList.remove('active');
        if (dot.dataset.section === activeId) dot.classList.add('active');
    });
}
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.indicator-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            const sec = document.getElementById(dot.dataset.section);
            if (sec) sec.scrollIntoView({ behavior: 'smooth' });
        });
    });
});

/*========== Scene Label ==========*/
const sceneData = {
    'Home': { title: 'TANK FARM', sub: 'ฟาร์มถังบรรจุน้ำมัน', icon: 'bxs-factory' },
    'About': { title: 'LOADING RACK', sub: 'จุดโหลดน้ำมัน', icon: 'bxs-gas-pump' },
    'Skills': { title: 'OIL PIPELINE', sub: 'ท่อขนส่งน้ำมัน', icon: 'bxs-cylinder' },
    'Experience': { title: 'OIL TRUCK', sub: 'รถบรรทุกน้ำมัน', icon: 'bxs-truck' },
    'Contact': { title: 'CONTROL ROOM', sub: 'ห้องควบคุมระบบ', icon: 'bxs-dashboard' }
};
function updateSceneLabel(sectionId) {
    const data = sceneData[sectionId];
    if (!data) return;
    const titleEl = document.getElementById('sceneLabelTitle');
    const subEl = document.getElementById('sceneLabelSub');
    const iconEl = document.querySelector('.scene-label-icon i');
    if (titleEl && titleEl.textContent !== data.title) {
        const label = document.querySelector('.scene-label');
        label.style.opacity = '0';
        label.style.transform = 'translateY(10px)';
        setTimeout(() => {
            titleEl.textContent = data.title;
            subEl.textContent = data.sub;
            if (iconEl) iconEl.className = 'bx ' + data.icon;
            label.style.opacity = '1';
            label.style.transform = 'translateY(0)';
        }, 300);
    }
    if (window.splineApp) {
        try { window.splineApp.setVariable('activeSection', sectionId.toLowerCase()); } catch (e) { }
    }
}

/*========== Spline 3D ==========*/
document.addEventListener('DOMContentLoaded', function () {
    const canvas = document.getElementById('canvas3d');
    const loader = document.getElementById('spline-loader');
    if (window.innerWidth < 768) { if (loader) loader.classList.add('hidden'); return; }
    loadSplineScene(canvas, loader);
});
async function loadSplineScene(canvas, loader) {
    try {
        const { Application } = await import('https://esm.sh/@splinetool/runtime');
        const spline = new Application(canvas);
        const SCENE_URL = 'https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode';
        await spline.load(SCENE_URL);
        window.splineApp = spline;
        if (loader) loader.classList.add('hidden');
        canvas.classList.add('loaded');
        try { spline.setVariable('activeSection', 'home'); } catch (e) { }
        window.addEventListener('scroll', () => {
            const progress = Math.min(window.scrollY / (document.body.scrollHeight - window.innerHeight), 1);
            try { spline.setVariable('scrollProgress', progress); } catch (e) { }
        });
    } catch (error) {
        console.warn('Spline scene could not be loaded:', error.message);
        if (loader) loader.classList.add('hidden');
    }
}

/*========== Mobile menu close ==========*/
document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.getElementById('menu-toggle');
    // Close menu when clicking a nav link
    document.querySelectorAll('.navbar a').forEach(link => {
        link.addEventListener('click', () => { if (menuToggle) menuToggle.checked = false; });
    });
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (menuToggle && menuToggle.checked) {
            const header = document.getElementById('header');
            if (!header.contains(e.target)) {
                menuToggle.checked = false;
            }
        }
    });
});
