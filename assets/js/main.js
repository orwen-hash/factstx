(() => {
  const header = document.querySelector('[data-header]');
  const nav = document.querySelector('[data-nav]');
  const navToggle = document.querySelector('[data-nav-toggle]');

  const setHeaderState = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });

  navToggle?.addEventListener('click', () => {
    const open = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!open));
    nav?.classList.toggle('is-open', !open);
    document.body.style.overflow = !open ? 'hidden' : '';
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
        document.body.style.overflow = '';
      }
    });
  });

  const tabs = document.querySelector('[data-tabs]');
  if (tabs) {
    const tabButtons = [...tabs.querySelectorAll('[role="tab"]')];
    const panels = [...tabs.querySelectorAll('[role="tabpanel"]')];
    tabButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const target = button.dataset.tab;
        tabButtons.forEach((item) => item.setAttribute('aria-selected', String(item === button)));
        panels.forEach((panel) => {
          const active = panel.dataset.panel === target;
          panel.hidden = !active;
          panel.classList.toggle('is-active', active);
        });
      });
    });
  }

  document.querySelectorAll('[data-accordion] .accordion-item button').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.accordion-item');
      const panel = item?.querySelector('.accordion-panel');
      const icon = item?.querySelector('.accordion-icon');
      const open = button.getAttribute('aria-expanded') === 'true';

      document.querySelectorAll('[data-accordion] .accordion-item').forEach((other) => {
        if (other !== item) {
          other.classList.remove('is-open');
          other.querySelector('button')?.setAttribute('aria-expanded', 'false');
          const otherPanel = other.querySelector('.accordion-panel');
          if (otherPanel) otherPanel.hidden = true;
          const otherIcon = other.querySelector('.accordion-icon');
          if (otherIcon) otherIcon.textContent = '+';
        }
      });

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
    if (message) message.textContent = 'Thanks! Connect this form to your mailing-list provider before launch.';
    newsletterForm.reset();
  });


  const contactForm = document.querySelector('[data-contact-form]');
  if (contactForm) {
    const serviceSelect = contactForm.querySelector('[name="service"]');
    const serviceParam = new URLSearchParams(window.location.search).get('service');
    const serviceMap = {
      'individual-essential': 'Individual Tax',
      'individual-premium': 'Individual Tax',
      'individual-custom': 'Individual Tax',
      'business-essential': 'Business Tax',
      'business-premium': 'Business Tax',
      'business-custom': 'Business Tax'
    };
    if (serviceSelect && serviceParam && serviceMap[serviceParam]) {
      serviceSelect.value = serviceMap[serviceParam];
    }

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const formData = new FormData(contactForm);
      const firstName = String(formData.get('firstName') || '').trim();
      const lastName = String(formData.get('lastName') || '').trim();
      const email = String(formData.get('email') || '').trim();
      const phone = String(formData.get('phone') || '').trim();
      const service = String(formData.get('service') || '').trim();
      const enquiry = String(formData.get('message') || '').trim();
      const subject = `FACTSTX enquiry — ${service || 'Financial services'} — ${firstName} ${lastName}`;
      const body = [
        `Name: ${firstName} ${lastName}`,
        `Email: ${email}`,
        `Phone: ${phone || 'Not provided'}`,
        `Service: ${service}`,
        '',
        'Enquiry:',
        enquiry
      ].join('\n');
      const mailto = `mailto:info@factstx.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const message = contactForm.querySelector('[data-contact-form-message]');
      if (message) message.textContent = 'Your email application is opening with the enquiry prepared.';
      window.location.href = mailto;
    });
  }

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  document.querySelectorAll('[data-year]').forEach((item) => {
    item.textContent = new Date().getFullYear();
  });
})();
