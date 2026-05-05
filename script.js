document.addEventListener('DOMContentLoaded', () => {
  // === Date ===
  const dateEl = document.getElementById('current-date');
  const now = new Date();
  const days = ['воскресенье','понедельник','вторник','среда','четверг','пятница','суббота'];
  const months = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
  dateEl.textContent = `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}, ${days[now.getDay()]}`;

  // === Theme toggle ===
  const themeBtn = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('gv-theme');
  if (saved === 'dark') { document.documentElement.setAttribute('data-theme','dark'); themeBtn.querySelector('.theme-icon').textContent = '☀️'; }
  themeBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? '' : 'dark');
    themeBtn.querySelector('.theme-icon').textContent = isDark ? '🌙' : '☀️';
    localStorage.setItem('gv-theme', isDark ? 'light' : 'dark');
  });

  // === Burger menu ===
  const burger = document.getElementById('nav-burger');
  const navLinks = document.getElementById('nav-links');
  burger.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => navLinks.classList.remove('open')));

  // === Search ===
  const searchOverlay = document.getElementById('search-overlay');
  document.getElementById('search-toggle').addEventListener('click', () => { searchOverlay.classList.add('open'); document.getElementById('search-input').focus(); });
  document.getElementById('search-close').addEventListener('click', () => searchOverlay.classList.remove('open'));
  searchOverlay.addEventListener('click', e => { if (e.target === searchOverlay) searchOverlay.classList.remove('open'); });

  // === Sticky header shadow ===
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 10), { passive: true });

  // === Back to top ===
  const btt = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => btt.classList.toggle('visible', window.scrollY > 400), { passive: true });
  btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // === Stat counter animation ===
  const statNums = document.querySelectorAll('.stat-number');
  const animateCount = (el) => {
    const target = +el.dataset.target;
    const dur = 2000;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.floor(p * target).toLocaleString('ru-RU');
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const statObs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { animateCount(e.target); statObs.unobserve(e.target); } });
  }, { threshold: 0.5 });
  statNums.forEach(n => statObs.observe(n));

  // === Fade-in on scroll ===
  document.querySelectorAll('.news-card, .expert-card, .poll-card, .info-panel, .hero-card').forEach(el => el.classList.add('fade-in'));
  const fadeObs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); fadeObs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in').forEach(el => fadeObs.observe(el));

  // === Reactions ===
  document.querySelectorAll('.reaction-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('reacted');
      const countEl = btn.querySelector('.reaction-count');
      let val = countEl.textContent;
      const isK = val.includes('K');
      let num = isK ? parseFloat(val) * 1000 : parseInt(val);
      num += btn.classList.contains('reacted') ? 1 : -1;
      countEl.textContent = num >= 1000 ? (num / 1000).toFixed(1) + 'K' : num;
      showToast('Голубь оценил вашу реакцию! 🕊️');
    });
  });

  // === Poll ===
  let voted = false;
  document.querySelectorAll('.poll-option').forEach(opt => {
    opt.addEventListener('click', () => {
      if (voted) return;
      voted = true;
      document.querySelectorAll('.poll-option').forEach(o => {
        o.classList.add('show-results');
        const fill = o.querySelector('.poll-bar-fill');
        setTimeout(() => fill.style.width = fill.dataset.percent + '%', 100);
      });
      opt.classList.add('voted');
      const countEl = document.getElementById('poll-total-count');
      countEl.textContent = '14 892';
      showToast('Ваш голос учтён! Спасибо за участие! 📊');
    });
  });

  // === Filter buttons ===
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.news-card').forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = ''; card.style.animation = 'fadeUp .4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // === Newsletter ===
  document.getElementById('newsletter-form').addEventListener('submit', e => {
    e.preventDefault();
    const note = document.getElementById('newsletter-note');
    note.textContent = '✅ Подписка оформлена! Ждите крошек новостей на почту!';
    document.getElementById('newsletter-input').value = '';
    showToast('Добро пожаловать в стаю! 🕊️');
  });

  // === Hero read btn ===
  document.getElementById('hero-read-btn').addEventListener('click', () => showToast('Полная версия будет в следующем выпуске! 📰'));

  // === Toast ===
  let toastTimer;
  function showToast(text) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-text').textContent = text;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
  }

  // === Nav active highlight ===
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
});
