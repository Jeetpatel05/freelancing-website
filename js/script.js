// Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) navbar.classList.add('nav-scrolled');
    else navbar.classList.remove('nav-scrolled');
  });

  // Active nav link
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 150;
      if (window.scrollY >= top) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
  });

  // Mobile menu
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const icon = menuBtn.querySelector('i');
    icon.className = mobileMenu.classList.contains('open') ? 'fas fa-xmark' : 'fas fa-bars';
  });
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuBtn.querySelector('i').className = 'fas fa-bars';
    });
  });

  // Scroll reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Trigger counter animation when stats enter view
        if (entry.target.querySelector('[data-count]') || entry.target.hasAttribute('data-count')) {
          animateCounters(entry.target);
        }
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Counter animation
  function animateCounters(scope) {
    const counters = scope.querySelectorAll('[data-count]');
    counters.forEach(counter => {
      if (counter.dataset.animated) return;
      counter.dataset.animated = 'true';
      const target = parseInt(counter.dataset.count);
      const duration = 1800;
      const start = performance.now();
      const update = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(update);
        else counter.textContent = target;
      };
      requestAnimationFrame(update);
    });
  }

  // Particles
  const particleContainer = document.getElementById('particles');
  const colors = ['#ff6b4a', '#4ade80', '#a78bfa', '#f472b6', '#38bdf8', '#fbbf24'];
  for (let i = 0; i < 28; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 2;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = Math.random() * 100 + '%';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.boxShadow = '0 0 10px ' + p.style.background;
    p.style.animationDuration = (Math.random() * 15 + 15) + 's';
    p.style.animationDelay = (Math.random() * 15) + 's';
    particleContainer.appendChild(p);
  }

  // Mouse parallax for hero visual
  const heroVisual = document.querySelector('.hero-visual');
  const floatCards = document.querySelectorAll('.float-card');
  if (heroVisual) {
    heroVisual.addEventListener('mousemove', (e) => {
      const rect = heroVisual.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      floatCards.forEach((card, i) => {
        const depth = (i + 1) * 6;
        card.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
      });
    });
    heroVisual.addEventListener('mouseleave', () => {
      floatCards.forEach(card => card.style.transform = '');
    });
  }

  // Service card glow follow
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const mx = ((e.clientX - rect.left) / rect.width) * 100;
      const my = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', mx + '%');
      card.style.setProperty('--my', my + '%');
    });
  });

  // Contact form
  const form = document.getElementById('contactForm');
  const toast = document.getElementById('toast');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    // Change button text to show it's loading
    const submitBtn = form.querySelector('.form-submit');
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
    
    try {
      // Send data to Formspree (Make sure to add your action link in the HTML form tag above!)
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        // Show success message
        toast.classList.add('show');
        form.reset();
        setTimeout(() => toast.classList.remove('show'), 4000);
      } else {
        alert('Oops! There was a problem sending your message. Please try again or email me directly.');
      }
    } catch (error) {
      alert('Oops! There was a network error. Please check your connection.');
    }
    
    // Reset button text
    submitBtn.innerHTML = originalBtnText;
  });