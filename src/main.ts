import './styles/tokens.css';
import './styles/lp.css';

import {
  FAQ_ITEMS,
  MENTORSHIP_PILLARS,
  METHOD_PILLARS,
  PROCESS_STEPS,
  SERVICE_ACCORDION_ITEMS,
  buildWhatsAppUrl,
} from './data/klaus-data';
import { initKlausDroneHero, type SprayMode } from './three/klaus-drone-hero';

/* ==========================================================================
   1. LINKS DIRETOS DO WHATSAPP (+55 48 99145-6151) COM CONTEXTO CLARO
   ========================================================================== */
function wirePrimaryWhatsAppLinks(): void {
  const bindings: Array<[string, string]> = [
    [
      'nav-wa-cta',
      'Olá, equipe Klaus. Vim pelo site e quero solicitar um atendimento (Limpeza Região Sul ou Mentoria/Venda de Drones).',
    ],
    [
      'mobile-wa-cta',
      'Olá, equipe Klaus. Vim pelo site e quero solicitar atendimento pelo WhatsApp.',
    ],
    [
      'hero-wa-primary',
      'Olá, equipe Klaus. Vim pelo site e quero pedir um orçamento de limpeza com drone na Região Sul (SC, RS ou PR).',
    ],
    [
      'ba-wa-cta',
      'Olá, equipe Klaus. Vi o antes e depois no site e quero orçar a limpeza da nossa estrutura na Região Sul.',
    ],
    [
      'steps-wa-cta',
      'Olá, equipe Klaus. Quero iniciar uma avaliação técnica pelo WhatsApp para limpeza com drone.',
    ],
    [
      'mentorship-wa-cta',
      'Olá, equipe Klaus. Tenho interesse na compra do drone homologado, treinamento e mentoria (nível Brasil e Américas).',
    ],
    [
      'regions-wa-cta',
      'Olá, equipe Klaus. Quero falar sobre atendimento na minha região (Limpeza no Sul ou Mentoria/Venda no Brasil e Américas).',
    ],
    [
      'faq-wa-link',
      'Olá, equipe Klaus. Gostaria de tirar uma dúvida técnica sobre limpeza com drone ou mentoria.',
    ],
    [
      'final-wa-cta',
      'Olá, equipe Klaus. Vim pelo site e gostaria de falar com o time comercial.',
    ],
    [
      'footer-wa-link',
      'Olá, equipe Klaus. Vim pelo site oficial da Klaus Limpeza com Drones, Venda e Mentoria.',
    ],
    [
      'floating-wa-fab',
      'Olá, equipe Klaus. Vim pelo site e quero falar com a equipe pelo WhatsApp.',
    ],
  ];

  for (const [id, msg] of bindings) {
    const el = document.getElementById(id) as HTMLAnchorElement | null;
    if (el) {
      el.href = buildWhatsAppUrl(msg);
    }
  }
}

/* ==========================================================================
   2. NAVBAR MORPHING + MENU MOBILE + PARALLAX SUTIL NA HERO
   ========================================================================== */
function initNavigationAndHeroParallax(): void {
  const header = document.getElementById('site-nav');
  const burger = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  const heroMedia = document.getElementById('hero-parallax-media');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const onScroll = (): void => {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 36);
    }
    if (heroMedia && !prefersReduced && y < window.innerHeight * 1.2) {
      const shift = Math.min(80, y * 0.2);
      heroMedia.style.transform = `scale(1.06) translate3d(0, ${shift.toFixed(1)}px, 0)`;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (burger && drawer) {
    const closeDrawer = (): void => {
      burger.setAttribute('aria-expanded', 'false');
      drawer.hidden = true;
    };

    burger.addEventListener('click', () => {
      const isOpen = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!isOpen));
      drawer.hidden = isOpen;
      if (!isOpen && header) {
        header.classList.add('is-scrolled');
      } else {
        onScroll();
      }
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }
}

/* ==========================================================================
   3. DRONE 3D INTERATIVO SEM CAIXA NA HERO (SKYCLEAN X9 • THREE.JS R187)
   ========================================================================== */
function initHero3D(): void {
  const canvas = document.getElementById('klaus-drone-canvas') as HTMLCanvasElement | null;
  if (!canvas) return;

  const controller = initKlausDroneHero(canvas);
  if (!controller) return;

  const modeButtons = document.querySelectorAll<HTMLButtonElement>('[data-spray-mode]');
  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = (btn.dataset.sprayMode as SprayMode) || 'foam';
      controller.setSprayMode(mode);
      modeButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });

  const orbitBtn = document.getElementById('btn-drone-orbit');
  orbitBtn?.addEventListener('click', () => {
    controller.triggerOrbitPulse();
  });
}

/* ==========================================================================
   4. ACORDEÃO HORIZONTAL EXPANSÍVEL DE 7 PAINÉIS (#SERVICOS)
   ========================================================================== */
function renderServicesAccordion(): void {
  const container = document.getElementById('services-accordion');
  if (!container) return;

  container.innerHTML = SERVICE_ACCORDION_ITEMS.map((item, idx) => {
    const isActive = idx === 0;
    const waHref = buildWhatsAppUrl(item.whatsappPrompt);
    return `
      <article
        class="acc-panel${isActive ? ' is-active' : ''}"
        tabindex="0"
        data-acc-index="${idx}"
        aria-label="${item.title}"
      >
        <img
          src="${item.image}"
          alt="${item.imageAlt}"
          class="acc-panel__img"
          loading="lazy"
          width="960"
          height="1200"
        />
        <div class="acc-panel__scrim" aria-hidden="true"></div>

        <div class="acc-panel__collapsed" aria-hidden="${isActive ? 'true' : 'false'}">
          <span class="acc-panel__index">${item.index}</span>
          <span class="acc-panel__vtitle">${item.shortTitle}</span>
        </div>

        <div class="acc-panel__expanded">
          <span class="acc-panel__tag">${item.tag}</span>
          <h3 class="acc-panel__title">${item.title}</h3>
          <p class="acc-panel__desc">${item.description}</p>
          <div class="acc-panel__footer">
            <span class="acc-panel__metric">${item.metric}</span>
            <a
              href="${waHref}"
              target="_blank"
              rel="noopener noreferrer"
              class="acc-panel__cta"
            >
              <span>Orçar no WhatsApp</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  const panels = Array.from(container.querySelectorAll<HTMLElement>('.acc-panel'));
  const activatePanel = (activeIdx: number): void => {
    panels.forEach((panel, i) => {
      const active = i === activeIdx;
      panel.classList.toggle('is-active', active);
      const collapsed = panel.querySelector('.acc-panel__collapsed');
      if (collapsed) {
        collapsed.setAttribute('aria-hidden', active ? 'true' : 'false');
      }
    });
  };

  panels.forEach((panel, idx) => {
    panel.addEventListener('mouseenter', () => {
      if (window.innerWidth >= 1024) activatePanel(idx);
    });
    panel.addEventListener('click', (ev) => {
      if ((ev.target as HTMLElement).closest('a')) return;
      if (window.innerWidth >= 1024) activatePanel(idx);
    });
    panel.addEventListener('focus', () => {
      if (window.innerWidth >= 1024) activatePanel(idx);
    });
  });
}

/* ==========================================================================
   5. PILARES DO MÉTODO, STEPPER DE 4 PASSOS, MENTORIA E FAQ
   ========================================================================== */
function renderMethodPillars(): void {
  const host = document.getElementById('method-pillars-list');
  if (!host) return;

  host.innerHTML = METHOD_PILLARS.map(
    (item) => `
      <article class="method-pillar reveal-up">
        <div class="method-pillar__icon" aria-hidden="true">${item.iconSvg}</div>
        <div>
          <h3 class="method-pillar__title">${item.title}</h3>
          <p class="method-pillar__desc">${item.description}</p>
        </div>
      </article>
    `,
  ).join('');
}

function initBeforeAfterSlider(): void {
  const stage = document.getElementById('ba-stage');
  const range = document.getElementById('ba-range') as HTMLInputElement | null;
  if (!stage || !range) return;

  const updatePos = (): void => {
    const val = Math.max(0, Math.min(100, Number(range.value) || 50));
    stage.style.setProperty('--pos', `${val}%`);
  };

  range.addEventListener('input', updatePos);
  updatePos();
}

function renderProcessSteps(): void {
  const grid = document.getElementById('process-steps-grid');
  if (!grid) return;

  grid.innerHTML = PROCESS_STEPS.map(
    (s, idx) => `
      <article class="step-card${idx === 0 ? ' is-active' : ''}" data-step-index="${idx}">
        <div class="step-card__badge">${s.step}</div>
        <h3 class="step-card__title">${s.title}</h3>
        <p class="step-card__desc">${s.description}</p>
      </article>
    `,
  ).join('');
}

function renderMentorshipPillars(): void {
  const host = document.getElementById('mentorship-pillars-list');
  if (!host) return;

  host.innerHTML = MENTORSHIP_PILLARS.map(
    (m) => `
      <article class="mentor-item">
        <span class="mentor-item__idx">${m.index}</span>
        <div>
          <h3 class="mentor-item__title">${m.title}</h3>
          <p class="mentor-item__desc">${m.description}</p>
        </div>
      </article>
    `,
  ).join('');
}

function renderFaqAccordion(): void {
  const host = document.getElementById('faq-accordion');
  if (!host) return;

  host.innerHTML = FAQ_ITEMS.map((item, idx) => {
    const isOpen = idx === 0;
    const panelId = `faq-panel-${idx}`;
    const btnId = `faq-btn-${idx}`;
    return `
      <div class="faq-item${isOpen ? ' is-open' : ''}">
        <button
          type="button"
          id="${btnId}"
          class="faq-trigger"
          aria-expanded="${isOpen ? 'true' : 'false'}"
          aria-controls="${panelId}"
        >
          <span class="faq-trigger__q">${item.question}</span>
          <span class="faq-trigger__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </span>
        </button>
        <div id="${panelId}" class="faq-panel" role="region" aria-labelledby="${btnId}">
          <div class="faq-panel__inner">
            <p class="faq-panel__answer">${item.answer}</p>
          </div>
        </div>
      </div>
    `;
  }).join('');

  const items = Array.from(host.querySelectorAll<HTMLElement>('.faq-item'));
  items.forEach((item) => {
    const btn = item.querySelector<HTMLButtonElement>('.faq-trigger');
    btn?.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      items.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ==========================================================================
   6. PROGRESSÃO POR SCROLL (#POR-QUE 01..03, STEPPER 1..4, REVEAL & FAB WHATSAPP)
   ========================================================================== */
function initScrollChoreography(): void {
  // 1. Reveal-up observer
  const revealEls = document.querySelectorAll<HTMLElement>('.reveal-up');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-inview'));
  }

  // 2. Iluminação progressiva dos argumentos 01 / 02 / 03 (#por-que) e Stepper 1..4 (#como-funciona)
  const whyItems = Array.from(document.querySelectorAll<HTMLElement>('#why-stagger-list .why-item'));
  const stepperBox = document.getElementById('process-stepper');
  const stepCards = Array.from(document.querySelectorAll<HTMLElement>('#process-steps-grid .step-card'));
  const fab = document.getElementById('floating-wa-fab');
  const finalCta = document.getElementById('contato');

  let finalCtaInView = false;
  if (finalCta && 'IntersectionObserver' in window) {
    const footerObs = new IntersectionObserver(
      (entries) => {
        finalCtaInView = entries[0]?.isIntersecting ?? false;
        updateScrollDrivenStates();
      },
      { threshold: 0.15 },
    );
    footerObs.observe(finalCta);
  }

  function updateScrollDrivenStates(): void {
    const vh = window.innerHeight || 800;

    // Iluminação 01..03 em #por-que
    whyItems.forEach((item, idx) => {
      const rect = item.getBoundingClientRect();
      const lit = idx === 0 || rect.top < vh * 0.76;
      item.classList.toggle('is-lit', lit);
    });

    // Stepper 1..4 em #como-funciona
    if (stepperBox && stepCards.length > 0) {
      const rect = stepperBox.getBoundingClientRect();
      const raw = (vh * 0.78 - rect.top) / Math.max(280, rect.height + vh * 0.28);
      const progress = Math.max(0.25, Math.min(1, raw));
      stepperBox.style.setProperty('--step-progress', progress.toFixed(3));
      const activeCount = Math.max(1, Math.min(stepCards.length, Math.ceil(progress * stepCards.length)));
      stepCards.forEach((card, idx) => {
        card.classList.toggle('is-active', idx < activeCount);
      });
    }

    // FAB inteligente do WhatsApp
    if (fab) {
      const showFab = window.scrollY > vh * 0.55 && !finalCtaInView;
      fab.classList.toggle('is-visible', showFab);
    }
  }

  window.addEventListener('scroll', updateScrollDrivenStates, { passive: true });
  window.addEventListener('resize', updateScrollDrivenStates, { passive: true });
  updateScrollDrivenStates();
}

/* ==========================================================================
   BOOT
   ========================================================================== */
function applyAuditModeIfRequested(): void {
  const qs = new URLSearchParams(window.location.search);
  if (qs.get('auditFull') !== '1') return;

  const hero = document.querySelector<HTMLElement>('.hero-section');
  if (hero) {
    const h = window.innerWidth <= 860 ? '820px' : '880px';
    hero.style.minHeight = h;
    hero.style.height = h;
  }
  if (qs.get('navScrolled') === '1') {
    document.getElementById('site-nav')?.classList.add('is-scrolled');
  }
  const offsetY = Number(qs.get('auditOffsetY') || 0);
  if (offsetY > 0) {
    document.body.style.marginTop = `-${offsetY}px`;
  }
  document.querySelectorAll<HTMLElement>('.reveal-up').forEach((el) => el.classList.add('is-inview'));
  document.querySelectorAll<HTMLElement>('.why-item').forEach((el) => el.classList.add('is-lit'));
}

function boot(): void {
  wirePrimaryWhatsAppLinks();
  renderServicesAccordion();
  renderMethodPillars();
  initBeforeAfterSlider();
  renderProcessSteps();
  renderMentorshipPillars();
  renderFaqAccordion();
  initNavigationAndHeroParallax();
  initHero3D();
  initScrollChoreography();
  applyAuditModeIfRequested();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
