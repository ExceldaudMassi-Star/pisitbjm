/* ===============================
   LOAD NAVBAR (SEMUA HALAMAN)
================================ */
fetch('components/navbar.html')
  .then(res => res.text())
  .then(data => {
    const placeholder = document.getElementById('navbar-placeholder');
    if (placeholder) {
      placeholder.innerHTML = data;
      initNavbar();
    }
  })
  .catch(err => console.error('Navbar load error:', err));


/* ===============================
   NAVBAR FUNCTION
================================ */
function initNavbar() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');

  if (!hamburger || !navMenu) return;

  // Toggle mobile menu
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
  });

  // Close menu when link clicked
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      hamburger.classList.remove('active');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
      navMenu.classList.remove('active');
      hamburger.classList.remove('active');
    }
  });
}


/* ===============================
   HERO PARALLAX & FADE (HOME ONLY)
================================ */
function updateHeroEffects() {
  const heroContent = document.querySelector('.hero-content');
  const heroSection = document.querySelector('.hero-section');

  if (!heroContent || !heroSection) return;

  const scrolled = window.pageYOffset;
  const heroHeight = heroSection.offsetHeight;
  const scrollPercent = Math.min(scrolled / heroHeight, 1);

  heroContent.style.opacity = 1 - scrollPercent;
  heroContent.style.transform =
    `translateY(${Math.min(scrolled * 0.25, 120)}px)`;
}

window.addEventListener('scroll', updateHeroEffects);
window.addEventListener('load', updateHeroEffects);


/* ===============================
   NAVBAR SCROLL EFFECT (SEMUA HALAMAN)
================================ */
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const heroSection = document.querySelector('.hero-section');

  // Kalau BUKAN halaman home
  if (!heroSection) {
    navbar.classList.add('scrolled');
    navbar.style.background = 'rgba(255,255,255,1)';
    return;
  }

  const heroHeight = heroSection.offsetHeight;
  const scrolled = window.pageYOffset;
  const percent = Math.min(scrolled / heroHeight, 1);
  const opacity = Math.min(percent * 1.5, 1);

  navbar.style.background = `rgba(255,255,255,${opacity})`;

  if (opacity >= 0.95) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


/* ===============================
   SMOOTH SCROLL (ANCHOR)
================================ */
document.addEventListener('click', function (e) {
  if (e.target.matches('a[href^="#"]')) {
    const target = document.querySelector(e.target.getAttribute('href'));
    if (!target) return;

    e.preventDefault();
    window.scrollTo({
      top: target.offsetTop - 70,
      behavior: 'smooth'
    });
  }
});


/* ===============================
   ANIMATION ON SCROLL
================================ */
function animateOnScroll() {
  const elements = document.querySelectorAll(
    '.editorial-item, .attraction-card, .culinary-card, .map-container'
  );

  elements.forEach(el => {
    const position = el.getBoundingClientRect().top;
    const screen = window.innerHeight / 1.3;

    if (position < screen) {
      el.classList.add('animate-on-scroll', 'visible');
    }
  });
}

window.addEventListener('load', animateOnScroll);
window.addEventListener('scroll', animateOnScroll);


/* ===============================
   ACTIVE NAV LINK (MULTI PAGE)
================================ */
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section');
  const links = document.querySelectorAll('.nav-link');

  let current = '';

  sections.forEach(section => {
    const top = section.offsetTop;
    if (pageYOffset >= top - 80) {
      current = section.getAttribute('id');
    }
  });

  links.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').includes(current)) {
      link.classList.add('active');
    }
  });
});



// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (event) => {
    if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// Video Hero Content Parallax and Fade Effects on Scroll
function updateHeroEffects() {
    // Handle hero content fade and parallax effects on scroll
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        const scrolled = window.pageYOffset;

        // Calculate how much the user has scrolled relative to the hero section height
        const heroHeight = document.querySelector('.hero-section').offsetHeight;
        const scrollPercent = Math.min(scrolled / heroHeight, 1); // Value between 0 and 1

        // Apply fade effect based on scroll percentage
        heroContent.style.opacity = 1 - scrollPercent;

        // Apply parallax effect (vertical movement) based on scroll
        const parallaxDistance = scrolled * 0.5; // Adjust multiplier to control parallax intensity
        heroContent.style.transform = `translateY(${parallaxDistance}px)`;
    }
}

// Initialize hero effects as soon as DOM is ready and update on scroll
document.addEventListener('DOMContentLoaded', updateHeroEffects);
window.addEventListener('load', updateHeroEffects);
window.addEventListener('scroll', updateHeroEffects);

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70, // Account for fixed navbar height
                behavior: 'smooth'
            });
        }
    });
});

// Animation on Scroll - Elements fade in when they come into view
const animateOnScroll = function() {
    const elements = document.querySelectorAll('.event-card, .attraction-card, .culinary-card, .map-container');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.classList.add('animate-on-scroll', 'visible');
        }
    });
};

// Initialize animations on load and scroll
window.addEventListener('load', animateOnScroll);
window.addEventListener('scroll', animateOnScroll);

// Navbar background change on scroll with opacity transition
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    const heroSection = document.querySelector('.hero-section');
    const heroHeight = heroSection.offsetHeight;

    // Calculate scroll percentage relative to hero section height
    const scrolled = window.pageYOffset;
    const scrollPercent = Math.min(scrolled / heroHeight, 1);

    // Apply gradual opacity to navbar background based on scroll position
    // Opacity increases from 0 to 1 as user scrolls from top to end of hero section
    const navbarOpacity = Math.min(scrollPercent * 1.5, 1); // Multiply by 1.5 to reach 100% before end of hero

    // Update navbar background with calculated opacity
    navbar.style.background = `rgba(255, 255, 255, ${navbarOpacity})`;

    // Add scrolled class when opacity reaches 1 to maintain shadow effect
    if (navbarOpacity >= 0.95) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Add active class to navigation links based on scroll position
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});