(() => {
  const header = document.querySelector('[data-header]');
  const nav = document.querySelector('[data-nav]');
  const navToggle = document.querySelector('[data-nav-toggle]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const setHeaderState = () => header?.classList.toggle('is-scrolled', window.scrollY > 12);
  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });

  navToggle?.addEventListener('click', () => {
    const open = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!open));
    nav?.classList.toggle('is-open', !open);
    document.body.classList.toggle('nav-open', !open);
  });

  document.querySelectorAll('.dropdown-toggle').forEach((button) => {
    button.addEventListener('click', (event) => {
      if (window.innerWidth > 920) return;
      event.preventDefault();
      const parent = button.closest('.has-dropdown');
      const open = button.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('.has-dropdown.is-open').forEach((item) => {
        if (item !== parent) {
          item.classList.remove('is-open');
          item.querySelector('.dropdown-toggle')?.setAttribute('aria-expanded', 'false');
        }
      });
      button.setAttribute('aria-expanded', String(!open));
      parent?.classList.toggle('is-open', !open);
    });
  });

  document.querySelectorAll('.primary-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 920) {
        nav?.classList.remove('is-open');
        navToggle?.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
      }
    });
  });

  document.querySelectorAll('[data-accordion] .accordion-item button').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.accordion-item');
      const panel = item?.querySelector('.accordion-panel');
      const icon = item?.querySelector('.accordion-icon');
      const open = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!open));
      item?.classList.toggle('is-open', !open);
      if (panel) panel.hidden = open;
      if (icon) icon.textContent = open ? '+' : '−';
    });
  });

  const newsletterForm = document.querySelector('[data-newsletter-form]');
  newsletterForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const message = newsletterForm.querySelector('[data-form-message]');
    const email = String(newsletterForm.querySelector('input[name="email"]')?.value || '').trim();
    if (message) message.textContent = 'Your email application is opening with the subscription request.';
    const subject = 'FACTSTX newsletter subscription request';
    const body = [
      'Please add me to the FACTSTX newsletter.',
      '',
      `Email: ${email || 'Not provided'}`,
      '',
      'Thank you.'
    ].join('\n');
    window.location.href = `mailto:info@factstx.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    newsletterForm.reset();
  });

  const contactForm = document.querySelector('[data-contact-form]');
  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const name = `${String(data.get('firstName') || '').trim()} ${String(data.get('lastName') || '').trim()}`.trim();
    const email = String(data.get('email') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const company = String(data.get('company') || '').trim();
    const industry = String(data.get('industry') || '').trim();
    const service = String(data.get('service') || '').trim();
    const messageText = String(data.get('message') || '').trim();
    const subject = `FACTSTX consultation request — ${company || name || 'Prospective client'}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || 'Not provided'}`,
      `Company: ${company || 'Not provided'}`,
      `Industry: ${industry || 'Not selected'}`,
      `Service: ${service || 'Not selected'}`,
      '',
      'Business need:',
      messageText
    ].join('\n');
    const status = contactForm.querySelector('[data-contact-form-message]');
    if (status) status.textContent = 'Your email application is opening with the consultation request prepared.';
    window.location.href = `mailto:info@factstx.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  document.querySelectorAll('[data-year]').forEach((item) => {
    item.textContent = new Date().getFullYear();
  });
})();
