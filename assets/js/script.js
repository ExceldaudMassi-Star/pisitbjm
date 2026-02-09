/* ===============================
   LOAD FOOTER (SEMUA HALAMAN)
   Moved to top to ensure it loads even if other scripts fail
================================ */
fetch('components/footer.html')
  .then(res => {
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    return res.text();
  })
  .then(data => {
    const footer = document.getElementById('footer-placeholder');
    if (footer) {
      footer.innerHTML = data;
    } else {
      console.warn('Footer placeholder not found');
    }
  })
  .catch(err => console.error('Footer load error:', err));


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
   HERO PARALLAX & FADE
   (HOME & HERO PAGES)
================================ */
function updateHeroEffects() {
  const heroSection = document.querySelector('.hero-section');
  const heroContent = document.querySelector('.hero-content');
  const heroBg = document.querySelector(
    '.hero-video, .hero-image'
  );

  if (!heroSection || !heroContent || !heroBg) return;

  const scrolled = window.pageYOffset;
  const heroHeight = heroSection.offsetHeight;
  const scrollPercent = Math.min(scrolled / heroHeight, 1);

  // Fade & move text
  heroContent.style.opacity = 1 - scrollPercent;
  heroContent.style.transform =
    `translateY(${Math.min(scrolled * 0.25, 120)}px)`;

  // Parallax background (INI YANG BARU)
  heroBg.style.transform =
    `translateY(${scrolled * 0.15}px)`;
}

window.addEventListener('scroll', updateHeroEffects);
window.addEventListener('load', updateHeroEffects);


/* ===============================
   NAVBAR SCROLL EFFECT
   (SEMUA HALAMAN, KONSISTEN)
================================ */
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const heroSection = document.querySelector('.hero-section');
  const scrolled = window.pageYOffset;

  // Kalau halaman TANPA hero
  if (!heroSection) {
    navbar.classList.add('scrolled');
    navbar.style.background = 'rgba(255,255,255,1)';
    return;
  }

  const heroHeight = heroSection.offsetHeight;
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

      // Remove any parallax effect that might have been applied
      if (el.classList.contains('parallax-scroll')) {
        el.classList.remove('parallax-scroll');
      }
    }
  });
}

window.addEventListener('load', animateOnScroll);
window.addEventListener('scroll', animateOnScroll);

// Additional check to remove parallax effects from attractions section specifically
window.addEventListener('scroll', () => {
  const attractionCards = document.querySelectorAll('.attraction-card');
  attractionCards.forEach(card => {
    if (card.classList.contains('parallax-scroll')) {
      card.classList.remove('parallax-scroll');
    }
  });
});


/* ===============================
   ACTIVE NAV LINK
   (MULTI PAGE + SCROLL)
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
    if (current && link.getAttribute('href') && link.getAttribute('href').includes(current)) {
      link.classList.add('active');
    }
  });
});


/* ===============================
   CALENDAR LOGIC
================================ */
/* ===============================
   CALENDAR LOGIC
================================ */
/* ===============================
   CALENDAR LOGIC (FIREBASE)
================================ */
const calendarGrid = document.querySelector('.calendar-grid');
const calendarTitle = document.getElementById('calendarTitle');

if (calendarGrid && calendarTitle) {
  let currentMonth = new Date();
  let events = []; // Store events from Firestore

  // Fetch events from Firestore once (or could be realtime)
  function fetchEvents() {
    if (!firebase.apps.length) return; // Check if firebase loaded

    const db = firebase.firestore();
    db.collection("events").get().then((querySnapshot) => {
      events = [];
      querySnapshot.forEach((doc) => {
        events.push(doc.data());
      });
      renderCalendar(); // Re-render after fetching
    }).catch((error) => {
      console.error("Error getting documents: ", error);
    });
  }

  function renderCalendar() {
    // hapus tanggal lama
    calendarGrid.querySelectorAll('.calendar-cell').forEach(el => el.remove());

    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    calendarTitle.textContent =
      currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' });

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Empty cells before first day
    for (let i = 0; i < firstDay; i++) {
      calendarGrid.appendChild(document.createElement('div'));
    }

    // Days with events
    for (let day = 1; day <= daysInMonth; day++) {
      const cell = document.createElement('div');
      cell.className = 'calendar-cell';

      const dateNum = document.createElement('div');
      dateNum.className = 'date-number';
      dateNum.textContent = day;
      cell.appendChild(dateNum);

      const fullDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

      // Filter events for this day
      // Assuming 'events' is populated by fetchEvents
      if (events.length > 0) {
        events
          .filter(e => e.date === fullDate)
          .forEach(e => {
            const box = document.createElement('div');
            box.className = 'event-box';
            box.style.cursor = 'pointer'; // Indicate clickable
            box.innerHTML = `<strong>${e.title}</strong>`;

            // Click event to open modal
            box.addEventListener('click', (ev) => {
              ev.stopPropagation(); // prevent bubbling
              openModal(e);
            });

            cell.appendChild(box);
          });
      }

      calendarGrid.appendChild(cell);
    }
  }

  document.getElementById('prevMonth').onclick = () => {
    currentMonth.setMonth(currentMonth.getMonth() - 1);
    renderCalendar();
  };

  document.getElementById('nextMonth').onclick = () => {
    currentMonth.setMonth(currentMonth.getMonth() + 1);
    renderCalendar();
  };

  // Initial Fetch & Render
  fetchEvents();
}

/* ===============================
   EVENT MODAL FUNCTIONS
================================ */
function openModal(eventData) {
  const modal = document.getElementById('eventModal');
  const title = document.getElementById('modalTitle');
  const date = document.getElementById('modalDate');
  const desc = document.getElementById('modalDesc');
  const img = document.getElementById('modalImage');
  const locBox = document.getElementById('modalLocationBox');
  const locName = document.getElementById('modalLocation') || document.createElement('span'); // fallback
  const locMap = document.getElementById('modalMapLink') || document.createElement('a'); // fallback
  const readMore = document.getElementById('modalReadMore') || document.createElement('a'); // fallback

  if (!modal) return;

  // Set Title
  title.textContent = eventData.title;

  // Format Date nice
  const dateObj = new Date(eventData.date);
  date.textContent = 'Through ' + dateObj.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  // Description
  desc.textContent = eventData.desc;

  // Image
  if (eventData.image) {
    img.src = eventData.image;
    img.parentElement.style.display = 'block';
  } else {
    img.parentElement.style.display = 'none';
  }

  // Location
  if (locBox) {
    if (eventData.location) {
      locBox.style.display = 'block';
      locName.textContent = eventData.location;
      if (eventData.mapLink) {
        locMap.href = eventData.mapLink;
        locMap.style.display = 'inline-block';
      } else {
        locMap.style.display = 'none';
      }
    } else {
      locBox.style.display = 'none';
    }
  }

  // Read More Button
  if (eventData.readMoreLink) {
    readMore.href = eventData.readMoreLink;
    readMore.style.display = 'inline-block';
  } else {
    readMore.style.display = 'none';
  }

  // Show
  modal.classList.add('active');
}

function closeModal() {
  const modal = document.getElementById('eventModal');
  if (modal) {
    modal.classList.remove('active');
  }
}

// Close when clicking outside content
document.addEventListener('click', (e) => {
  const modal = document.getElementById('eventModal');
  if (modal && e.target === modal) {
    closeModal();
  }
});

// Background parallax adjustment
window.addEventListener('scroll', () => {
  const bg = document.querySelector('.hero-image-bg');
  if (!bg) return;

  const scrolled = window.pageYOffset;
  bg.style.transform = `translateY(${scrolled * 0.25}px)`;
});

/* ==========================================================================
   [NEW] LOGIC UNTUK HALAMAN ATTRACTION-DETAILS.HTML
   (Fitur Sticky Map & Scroll Observation)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const mapContainer = document.getElementById('sticky-map');

  // Hanya jalankan jika elemen map ada (artinya kita di halaman detail)
  if (mapContainer) {

    // 1. Inisialisasi Map (Default view ke Banjarmasin)
    const map = L.map('sticky-map').setView([-3.3194, 114.5928], 13);

    // Tambahkan Tile Layer (OpenStreetMap)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Simpan referensi marker agar bisa dikelola
    const markers = {};

    // 2. Ambil semua artikel atraksi
    const articles = document.querySelectorAll('.attraction-article');

    // Loop setiap artikel untuk menambahkan marker ke peta
    articles.forEach(article => {
      const lat = parseFloat(article.getAttribute('data-lat'));
      const lng = parseFloat(article.getAttribute('data-lng'));
      const title = article.querySelector('h2').innerText;
      const id = article.id;

      if (lat && lng) {
        // Buat marker
        const marker = L.marker([lat, lng]).addTo(map)
          .bindPopup(`<b>${title}</b>`);

        // Simpan marker dengan key ID artikel
        markers[id] = marker;
      }
    });

    // 3. Setup Intersection Observer untuk mendeteksi scroll
    const observerOptions = {
      root: null,
      rootMargin: '-50px 0px -50% 0px', // Trigger saat elemen melewati tengah layar
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const article = entry.target;
          const lat = parseFloat(article.getAttribute('data-lat'));
          const lng = parseFloat(article.getAttribute('data-lng'));
          const zoom = parseInt(article.getAttribute('data-zoom')) || 15;
          const id = article.id;

          // Arahkan peta ke lokasi artikel yang sedang dilihat
          if (lat && lng) {
            map.flyTo([lat, lng], zoom, {
              animate: true,
              duration: 1.2
            });

            // Buka popup marker terkait
            if (markers[id]) {
              markers[id].openPopup();
            }
          }

          // Highlight Navigation Link
          document.querySelectorAll('.nav-item').forEach(nav => {
            nav.classList.remove('active');
            if (nav.getAttribute('href') === `#${id}`) {
              nav.classList.add('active');
              // Optional: Scroll nav link into view if list is scrollable
              nav.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
          });
        }
      });
    }, observerOptions);

    // Mulai observe setiap artikel
    articles.forEach(article => {
      observer.observe(article);
    });
  }
});