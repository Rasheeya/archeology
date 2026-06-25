document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Navbar Scroll Effect ---
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once in case page loads scrolled
  }

  // --- 2. Mobile Responsive Menu ---
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });
  }

  // --- 3. Scroll Reveal Animation ---
  const fadeElems = document.querySelectorAll('.fade-in');
  const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('appear');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  });

  fadeElems.forEach(elem => {
    appearOnScroll.observe(elem);
  });

  // --- 4. Interactive Simulation & Mock Database State ---
  initializeMockDatabase();
  setupDynamicNav();
  setupNewsletter();

  // --- 4.5 Animated Counter for Stats ---
  const statNums = document.querySelectorAll('.stat-num, .stat-card .value');
  const animateCounter = (el) => {
    const text = el.innerText;
    const numMatch = text.match(/[\d,]+/);
    if (!numMatch) return;
    
    const targetStr = numMatch[0];
    const targetNum = parseInt(targetStr.replace(/,/g, ''), 10);
    if (isNaN(targetNum) || targetNum === 0) return;

    const prefix = text.substring(0, numMatch.index);
    const suffix = text.substring(numMatch.index + targetStr.length);
    
    let startTime = null;
    const duration = 2000;
    
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeProgress = progress * (2 - progress); // easeOutQuad
      
      const currentNum = Math.floor(easeProgress * targetNum);
      const displayNum = targetStr.includes(',') ? currentNum.toLocaleString() : currentNum;
      
      el.innerText = `${prefix}${displayNum}${suffix}`;
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.innerText = text;
      }
    };
    window.requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(elem => counterObserver.observe(elem));

  // --- 5. Password Toggle ---
  document.querySelectorAll('.toggle-password').forEach(button => {
    button.addEventListener('click', function() {
      const input = this.parentElement.querySelector('input');
      if (input && input.tagName === 'INPUT') {
        if (input.type === 'password') {
          input.type = 'text';
          this.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>';
        } else {
          input.type = 'password';
          this.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
        }
      }
    });
  });
});

// --- Mock Database Management ---
const DEFAULT_USERS = [
  {
    username: "Heinrich_S",
    email: "user@archaios.org",
    password: "password",
    role: "user",
    avatar: "assets/web_img_a25bf0fc.webp",
    savedArticles: [
      "LIDAR Technology Reveals Forgotten Cities",
      "Excavations at Petra: New Chambers Found"
    ],
    excavations: [
      { site: "Valley of the Kings, Egypt", status: "Approved", date: "Oct 12, 2026" },
      { site: "Pompeii Terraces, Italy", status: "Pending Review", date: "Dec 05, 2026" }
    ],
    totalDigs: 4,
    relicsCataloged: 12
  },
  {
    username: "Dr_Jones",
    email: "admin@archaios.org",
    password: "password",
    role: "admin",
    avatar: "assets/web_img_b7119856.webp"
  }
];

const DEFAULT_SITES = [
  { id: 1, name: "Valley of the Kings", location: "Egypt", teamSize: 24, budget: "$150,000", status: "Active" },
  { id: 2, name: "Pompeii Ruins", location: "Italy", teamSize: 18, budget: "$95,000", status: "Active" },
  { id: 3, name: "Machu Picchu Terraces", location: "Peru", teamSize: 15, budget: "$110,000", status: "Suspended" },
  { id: 4, name: "Petra Hidden Tombs", location: "Jordan", teamSize: 32, budget: "$210,000", status: "Active" }
];

function initializeMockDatabase() {
  if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify(DEFAULT_USERS));
  }
  if (!localStorage.getItem('excavationSites')) {
    localStorage.setItem('excavationSites', JSON.stringify(DEFAULT_SITES));
  }
}

// Get Currently Logged In User
function getCurrentUser() {
  const userJson = localStorage.getItem('currentUser');
  return userJson ? JSON.parse(userJson) : null;
}

// Set Active Navigation Highlight & Auth Button Swap
function setupDynamicNav() {
  const navActions = document.querySelector('.nav-actions');
  
  if (!navActions) return;

  const currentUser = getCurrentUser();
  if (currentUser) {
    const dashboardUrl = currentUser.role === 'admin' ? 'admin-dashboard.html' : 'user-dashboard.html';
    navActions.innerHTML = `
      <a href="${dashboardUrl}" class="btn btn-primary" style="padding: 0.5rem 1.25rem; font-size: 0.75rem;">Dashboard</a>
      <a href="#" id="nav-logout" class="btn btn-secondary" style="padding: 0.5rem 1.25rem; font-size: 0.75rem; margin-left: 0.5rem;">Logout</a>
    `;
    
    // Add logout listener
    const logoutBtn = document.getElementById('nav-logout');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('currentUser');
        window.location.reload();
      });
    }
  } else {
    navActions.innerHTML = `
      <a href="login.html" class="btn btn-secondary" style="padding: 0.5rem 1.25rem; font-size: 0.75rem;">Login</a>
    `;
  }
}

// Simple newsletter subscription simulation
function setupNewsletter() {
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('.newsletter-input');
      if (input && input.value) {
        alert(`Thank you! ${input.value} has been subscribed to the Archaios Research Journal.`);
        input.value = '';
      }
    });
  }
}

// Utility to active class highlighters based on URL
document.addEventListener('DOMContentLoaded', () => {
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll('.nav-item').forEach(li => {
    const a = li.querySelector('a');
    if (a && a.getAttribute('href') === currentPath) {
      li.classList.add('active');
    } else {
      li.classList.remove('active');
    }
  });
});
