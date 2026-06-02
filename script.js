 /* ---- Desktop dropdowns ---- */
    document.querySelectorAll('.nav__group').forEach(group => {
      const btn = group.querySelector('.nav__group-btn');
      btn.addEventListener('click', () => {
        const isOpen = group.classList.contains('open');
        // close all
        document.querySelectorAll('.nav__group').forEach(g => g.classList.remove('open'));
    if (!isOpen) {
      group.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
        } else {
      btn.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // close on outside click
    document.addEventListener('click', e => {
      if (!e.target.closest('.nav__group')) {
      document.querySelectorAll('.nav__group').forEach(g => {
        g.classList.remove('open');
        g.querySelector('.nav__group-btn').setAttribute('aria-expanded', 'false');
      });
      }
    });

    /* ---- Hamburger / mobile nav ---- */
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobileNav');

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
    });

    /* ---- Mobile dropdowns ---- */
    document.querySelectorAll('.nav__mobile-group').forEach(group => {
      const btn = group.querySelector('.nav__mobile-group-btn');
      btn.addEventListener('click', () => {
      group.classList.toggle('open');
      });
    });

    /* ---- Close mobile nav on outside click ---- */
    document.addEventListener('click', e => {
      if (!e.target.closest('header')) {
      mobileNav.classList.remove('open');
    hamburger.classList.remove('open');
      }
    });