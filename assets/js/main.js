// LearnMORE - Main JavaScript
// Founded by Beautah Kipruto

// Theme Toggle
function toggleTheme() {
const body = document.body;
const themeBtn = document.querySelector('.btn-theme i');
const currentTheme = body.getAttribute('data-theme');

if (currentTheme === 'dark') {
body.removeAttribute('data-theme');
themeBtn.className = 'fas fa-moon';
localStorage.setItem('theme', 'light');
} else {
body.setAttribute('data-theme', 'dark');
themeBtn.className = 'fas fa-sun';
localStorage.setItem('theme', 'dark');
}
}

// Load saved theme
document.addEventListener('DOMContentLoaded', () => {
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
document.body.setAttribute('data-theme', 'dark');
const themeBtn = document.querySelector('.btn-theme i');
if (themeBtn) themeBtn.className = 'fas fa-sun';
}
});

// Search Functionality
const searchBox = document.querySelector('.search-box input');
if (searchBox) {
searchBox.addEventListener('keypress', (e) => {
if (e.key === 'Enter') {
const query = searchBox.value.trim();
if (query) {
alert(`Searching for: ${query}\n\nSearch functionality coming soon!`);
}
}
});
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener('click', function (e) {
e.preventDefault();
const target = document.querySelector(this.getAttribute('href'));
if (target) {
target.scrollIntoView({
behavior: 'smooth',
block: 'start'
});
}
});
});

// Mobile Menu Toggle
const createMobileMenu = () => {
const nav = document.querySelector('.nav-links');
if (!nav) return;

const menuBtn = document.createElement('button');
menuBtn.className = 'mobile-menu-btn';
menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
menuBtn.style.cssText = 'display:none; background:transparent; border:none; color:white; font-size:1.5rem; cursor:pointer; padding:10px;';

const navContainer = document.querySelector('.nav-container');
navContainer.insertBefore(menuBtn, navContainer.querySelector('.nav-actions'));

menuBtn.addEventListener('click', () => {
nav.classList.toggle('mobile-active');
menuBtn.querySelector('i').className = nav.classList.contains('mobile-active') ? 'fas fa-times' : 'fas fa-bars';
});

// Show mobile menu button on small screens
const checkMobile = () => {
if (window.innerWidth <= 768) {
menuBtn.style.display = 'block';
} else {
menuBtn.style.display = 'none';
nav.classList.remove('mobile-active');
}
};

window.addEventListener('resize', checkMobile);
checkMobile();
};

createMobileMenu();

// Scroll Progress Indicator
const createScrollProgress = () => {
const progressBar = document.createElement('div');
progressBar.style.cssText = 'position:fixed; top:0; left:0; height:3px; background:linear-gradient(90deg, #667eea 0%, #764ba2 100%); z-index:9999; transition:width 0.1s;';
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
const scrolled = (window.scrollY / windowHeight) * 100;
progressBar.style.width = scrolled + '%';
});
};

if (document.querySelector('.content-body')) {
createScrollProgress();
}

// Animate on Scroll
const observeElements = () => {
const observer = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.style.opacity = '1';
entry.target.style.transform = 'translateY(0)';
}
});
}, { threshold: 0.1 });

document.querySelectorAll('.method-card, .course-card, .feature-item').forEach(el => {
el.style.opacity = '0';
el.style.transform = 'translateY(30px)';
el.style.transition = 'all 0.6s ease';
observer.observe(el);
});
};

if (document.querySelector('.home-main')) {
observeElements();
}

// Code Copy Functionality
document.querySelectorAll('.code-block').forEach(block => {
const copyBtn = document.createElement('button');
copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy';
copyBtn.style.cssText = 'position:absolute; top:10px; right:10px; background:rgba(255,255,255,0.1); color:white; border:none; padding:8px 15px; border-radius:4px; cursor:pointer; font-size:0.85rem;';
block.style.position = 'relative';
block.appendChild(copyBtn);

copyBtn.addEventListener('click', () => {
const code = block.textContent.replace('Copy', '').trim();
navigator.clipboard.writeText(code).then(() => {
copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
setTimeout(() => {
copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy';
}, 2000);
});
});
});

// Stats Counter Animation
const animateStats = () => {
const stats = document.querySelectorAll('.stat strong, .stat-number');
stats.forEach(stat => {
const target = parseInt(stat.textContent.replace(/\D/g, ''));
if (!target) return;

let current = 0;
const increment = target / 50;
const timer = setInterval(() => {
current += increment;
if (current >= target) {
stat.textContent = stat.textContent.replace(/\d+/, target);
clearInterval(timer);
} else {
stat.textContent = stat.textContent.replace(/\d+/, Math.floor(current));
}
}, 30);
});
};

const statsObserver = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if (entry.isIntersecting) {
animateStats();
statsObserver.disconnect();
}
});
});

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// Console Welcome Message
console.log('%cWelcome to LearnMORE! 🚀', 'font-size:20px; font-weight:bold; color:#667eea;');
console.log('%cFounded by Beautah Kipruto', 'font-size:14px; color:#764ba2;');
console.log('%cEmpowering Engineers Worldwide 🌍', 'font-size:14px; color:#10b981;');
console.log('%cInterested in contributing? Contact us!', 'font-size:12px; color:#666;');
