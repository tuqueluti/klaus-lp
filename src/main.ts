import './styles/lp.css';
import {
  DIFFERENTIALS,
  FAQS_B2B,
  FAQS_MENTORIA,
  HERO_ORBIT_ITEMS,
  KLAUS_SOLUTIONS,
  SEGMENTS,
  buildWhatsAppUrl,
  type KlausSolution,
  type SegmentId,
} from './data/klaus-data';

const WA_ICON_SM = `<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.01Zm-7.01 15.24h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.24 3.75.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.1-.23-.17-.48-.29Z"/></svg>`;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function setHref(id: string, href: string): void {
  const el = document.getElementById(id) as HTMLAnchorElement | null;
  if (el) el.href = href;
}

function buildSolutionWhatsAppUrl(sol: KlausSolution, optIndex = 0): string {
  const opt = sol.options[Math.max(0, Math.min(optIndex, sol.options.length - 1))];
  if (sol.ctaType === 'mentoria') {
    return buildWhatsAppUrl(
      [
        'Olá, equipe Klaus! Vim pela página oficial e quero informações sobre Compra de Drone e Mentoria Regional:',
        `• Modalidade: ${sol.name}`,
        `• Escopo: ${opt.label}`,
        'Gostaria de consultar valores de tabela e disponibilidade na minha cidade/região.',
      ].join('\n'),
    );
  }
  return buildWhatsAppUrl(
    [
      'Olá, equipe Klaus! Vim pela página oficial e gostaria de solicitar um orçamento de limpeza com drones:',
      `• Serviço: ${sol.name}`,
      `• Porte/Escopo: ${opt.label}`,
      'Podemos alinhar uma avaliação técnica?',
    ].join('\n'),
  );
}

function hydrateStaticSections(): void {
  const defaultWa = buildWhatsAppUrl(
    'Olá, equipe Klaus! Vim pela página oficial e gostaria de atendimento sobre limpeza com drones, venda de equipamentos ou mentoria.',
  );
  setHref('header-wa-btn', defaultWa);
  setHref('footer-wa-btn', defaultWa);
  setHref('mobile-sticky-wa', defaultWa);

  const diffsGrid = document.getElementById('diffs-grid');
  if (diffsGrid) {
    diffsGrid.innerHTML = DIFFERENTIALS.map(
      (d) => `
      <article class="diff-card ${d.highlight ? 'diff-card--highlight' : ''}">
        <span class="diff-card__badge">${escapeHtml(d.badge)}</span>
        <h3 class="diff-card__title">${escapeHtml(d.title)}</h3>
        <p class="diff-card__desc">${escapeHtml(d.description)}</p>
      </article>
    `,
    ).join('');
  }

  const faqB2b = document.getElementById('faq-b2b-list');
  if (faqB2b) {
    faqB2b.innerHTML = FAQS_B2B.map(
      (f, idx) => `
      <details class="faq-item" ${idx === 0 ? 'open' : ''}>
        <summary>${escapeHtml(f.question)}</summary>
        <p class="faq-item__answer">${escapeHtml(f.answer)}</p>
      </details>
    `,
    ).join('');
  }

  const faqMen = document.getElementById('faq-mentoria-list');
  if (faqMen) {
    faqMen.innerHTML = FAQS_MENTORIA.map(
      (f, idx) => `
      <details class="faq-item" ${idx === 0 ? 'open' : ''}>
        <summary>${escapeHtml(f.question)}</summary>
        <p class="faq-item__answer">${escapeHtml(f.answer)}</p>
      </details>
    `,
    ).join('');
  }
}

/* ==========================================================================
   HERO QUICK-FINDER: ATUALIZA LINK DO WHATSAPP EM TEMPO REAL OU ROLA ATÉ A ÁREA
   ========================================================================== */
function initHeroQuickFinder(): void {
  const goalSel = document.getElementById('finder-goal') as HTMLSelectElement | null;
  const cityInp = document.getElementById('finder-city') as HTMLInputElement | null;
  const scrollBtn = document.getElementById('finder-scroll-btn');
  const waBtn = document.getElementById('finder-wa-btn') as HTMLAnchorElement | null;
  const waLabel = document.getElementById('finder-wa-label');

  function syncQuickFinder(): void {
    if (!goalSel || !waBtn) return;
    const val = goalSel.value;
    const city = cityInp?.value.trim() || 'a informar';

    if (val === 'mentoria-cidade' || val === 'venda-drone') {
      if (waLabel) {
        waLabel.textContent =
          val === 'venda-drone' ? 'Consultar compra do drone no WhatsApp' : 'Consultar minha cidade no WhatsApp';
      }
      waBtn.href = buildWhatsAppUrl(
        [
          'Olá, equipe Klaus! Vim pela página oficial e tenho interesse em Compra de Drone Homologado + Mentoria Regional:',
          `• Cidade/Estado de interesse: ${city}`,
          'Gostaria de consultar o valor de tabela de fábrica do SkyClean e os 6 meses de acompanhamento.',
        ].join('\n'),
      );
      return;
    }

    const labelMap: Record<string, string> = {
      'orcamento-industrial': 'Planta Industrial, Silos ou Galpão',
      'orcamento-predial': 'Prédio Comercial, Vidro Espelhado ou Condomínio',
      'orcamento-telhado': 'Telhado Industrial ou Usina Solar',
      'orcamento-construtora': 'Construtora (Teste de Vedação / Pós-Obra)',
    };
    if (waLabel) waLabel.textContent = 'Pedir orçamento no WhatsApp';
    waBtn.href = buildWhatsAppUrl(
      [
        'Olá, equipe Klaus! Vim pela página oficial e quero solicitar um orçamento de limpeza em altura com drones:',
        `• Estrutura: ${labelMap[val] || 'Limpeza Predial e Industrial'}`,
        `• Cidade/UF: ${city}`,
      ].join('\n'),
    );
  }

  goalSel?.addEventListener('change', syncQuickFinder);
  cityInp?.addEventListener('input', syncQuickFinder);
  syncQuickFinder();

  scrollBtn?.addEventListener('click', () => {
    const val = goalSel?.value || '';
    const city = cityInp?.value.trim() || '';
    if (val === 'mentoria-cidade' || val === 'venda-drone') {
      const menCity = document.getElementById('men-city') as HTMLInputElement | null;
      if (menCity && city) menCity.value = city;
      document.getElementById('mentoria-regional')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      const b2bCity = document.getElementById('b2b-city') as HTMLInputElement | null;
      if (b2bCity && city) b2bCity.value = city;
      document.getElementById('orcamento-b2b')?.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

/* ==========================================================================
   PALCO ORBITAL 60FPS NA HERO (ASSINATURA VISUAL ESTILO FF DECORARU)
   ========================================================================== */
function initHeroFloatingStage(onOpenSolution: (id: string) => void): void {
  const stage = document.getElementById('hero-orbit-stage');
  const centerLogo = document.getElementById('hero-orbit-logo');
  const cardsContainer = document.getElementById('hero-orbit-cards');
  if (!stage || !centerLogo || !cardsContainer) return;

  cardsContainer.innerHTML = HERO_ORBIT_ITEMS.map(
    (item, idx) => `
    <button
      type="button"
      class="orbit-card"
      style="left: ${item.xPct}%; top: ${item.yPct}%; transform: translate3d(-50%, -50%, 0);"
      data-orbit-idx="${idx}"
      data-open-modal="${item.solutionId}"
      aria-label="Ver detalhes de ${escapeHtml(item.label)}"
    >
      <img
        src="${item.image}"
        alt="${escapeHtml(item.label)}"
        width="106"
        height="84"
        class="orbit-card__img"
        fetchpriority="${idx < 4 ? 'high' : 'auto'}"
      />
      <span class="orbit-card__title">${escapeHtml(item.label)}</span>
      <span class="orbit-card__min">${escapeHtml(item.subTag)}</span>
    </button>
  `,
  ).join('');

  cardsContainer.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-open-modal]');
    if (btn?.dataset.openModal) {
      onOpenSolution(btn.dataset.openModal);
    }
  });

  const cardEls = Array.from(cardsContainer.querySelectorAll<HTMLElement>('[data-orbit-idx]'));
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let ptrTargetX = 0;
  let ptrTargetY = 0;
  let ptrSmoothX = 0;
  let ptrSmoothY = 0;
  let isVisible = true;

  stage.addEventListener(
    'pointermove',
    (e) => {
      const rect = stage.getBoundingClientRect();
      ptrTargetX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      ptrTargetY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    },
    { passive: true },
  );

  stage.addEventListener(
    'pointerleave',
    () => {
      ptrTargetX = 0;
      ptrTargetY = 0;
    },
    { passive: true },
  );

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    io.observe(stage);
  }

  function tick(nowMs: number): void {
    if (isVisible && centerLogo) {
      const t = nowMs * 0.001;
      ptrSmoothX += (ptrTargetX - ptrSmoothX) * 0.08;
      ptrSmoothY += (ptrTargetY - ptrSmoothY) * 0.08;

      const logoY = Math.sin(t * 1.1) * 4;
      centerLogo.style.transform = `translate3d(calc(-50% + ${(ptrSmoothX * 8).toFixed(1)}px), calc(-50% + ${(logoY + ptrSmoothY * 8).toFixed(1)}px), 0)`;

      cardEls.forEach((el, idx) => {
        const phase = idx * 0.85;
        const dx = Math.cos(t * 0.8 + phase) * 4.5 - ptrSmoothX * (9 + (idx % 3) * 3);
        const dy = Math.sin(t * 0.95 + phase) * 5.5 - ptrSmoothY * (9 + (idx % 2) * 3);
        el.style.transform = `translate3d(calc(-50% + ${dx.toFixed(1)}px), calc(-50% + ${dy.toFixed(1)}px), 0)`;
      });
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ==========================================================================
   MODAL TÉCNICO DE SOLUÇÃO
   ========================================================================== */
function initSolutionModal(): { openModal: (id: string) => void } {
  const dialog = document.getElementById('solution-modal') as HTMLDialogElement | null;
  const closeBtn = document.getElementById('pmodal-close');
  const body = document.getElementById('pmodal-body');

  closeBtn?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  function openModal(id: string): void {
    const sol = KLAUS_SOLUTIONS.find((s) => s.id === id);
    if (!sol || !dialog || !body) return;

    const waHref = buildSolutionWhatsAppUrl(sol, 0);
    body.innerHTML = `
      <img src="${sol.image}" alt="${escapeHtml(sol.name)}" class="pmodal__img" />
      <span class="eyebrow">${escapeHtml(sol.tagMono)}</span>
      <h3 id="pmodal-title" style="margin:0.2rem 0 0.6rem;font-size:1.35rem;font-weight:800;">${escapeHtml(sol.name)}</h3>
      <p style="margin:0 0 0.8rem;font-size:0.9rem;color:#334155;">${escapeHtml(sol.summary)}</p>
      <div style="background:#F4F6F8;padding:0.85rem;border-radius:10px;margin-bottom:1rem;font-size:0.83rem;display:grid;gap:0.4rem;">
        <div><strong>Substratos:</strong> ${escapeHtml(sol.substrates)}</div>
        <div><strong>Segurança NR-35:</strong> ${escapeHtml(sol.safetyAdvantage)}</div>
        <div><strong>Produtividade:</strong> ${escapeHtml(sol.speedGain)}</div>
      </div>
      <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn ${sol.ctaType === 'mentoria' ? 'btn--safety' : 'btn--whatsapp'} btn--lg btn--full">
        ${WA_ICON_SM}
        <span>${sol.ctaType === 'mentoria' ? 'Consultar Drone & Mentoria no WhatsApp' : 'Solicitar Orçamento no WhatsApp'}</span>
      </a>
    `;
    dialog.showModal();
  }

  return { openModal };
}

/* ==========================================================================
   VITRINE FILTRÁVEL DE SOLUÇÕES B2B & MENTORIA
   ========================================================================== */
function initSolutionsCatalog(onOpenModal: (id: string) => void): void {
  const headerStrip = document.getElementById('header-seg-strip');
  const pillsEl = document.getElementById('segment-pills');
  const gridEl = document.getElementById('solutions-grid');
  const countEl = document.getElementById('catalog-count');
  const clearBtn = document.getElementById('catalog-clear-btn');
  const emptyEl = document.getElementById('catalog-empty');
  const emptyReset = document.getElementById('catalog-empty-reset');
  const searchInp = document.getElementById('header-search-input') as HTMLInputElement | null;

  let activeSeg: SegmentId = 'todos';
  let query = '';
  const selectedOpt = new Map<string, number>();

  function syncControls(): void {
    if (headerStrip) {
      headerStrip.innerHTML = SEGMENTS.map(
        (s) => `
        <button type="button" class="hcat-link ${activeSeg === s.id ? 'is-active' : ''}" data-hseg="${s.id}">
          ${escapeHtml(s.label)}
        </button>
      `,
      ).join('');
    }
    if (pillsEl) {
      pillsEl.innerHTML = SEGMENTS.map(
        (s) => `
        <button type="button" class="cat-pill ${activeSeg === s.id ? 'is-active' : ''}" data-seg-pill="${s.id}">
          ${escapeHtml(s.label)}
        </button>
      `,
      ).join('');
    }
  }

  function renderCard(sol: KlausSolution): string {
    const idx = selectedOpt.get(sol.id) ?? 0;
    const opt = sol.options[idx] ?? sol.options[0];
    const waHref = buildSolutionWhatsAppUrl(sol, idx);
    const isMen = sol.ctaType === 'mentoria';

    return `
      <article class="pcard ${isMen ? 'pcard--mentoria' : ''}" data-sol-card="${sol.id}">
        <div class="pcard__media">
          <button type="button" class="pcard__img-btn" data-open-modal="${sol.id}" aria-label="Ver detalhes de ${escapeHtml(sol.name)}">
            <img src="${sol.image}" alt="${escapeHtml(sol.name)}" class="pcard__img" loading="lazy" />
          </button>
          <div class="pcard__badges">
            <span class="pcard__pill ${isMen ? 'pcard__pill--safety' : ''}">${escapeHtml(sol.segmentLabel)}</span>
          </div>
        </div>

        <div class="pcard__body">
          <span class="pcard__mono">${escapeHtml(sol.tagMono)}</span>
          <h3 class="pcard__title">
            <button type="button" class="pcard__title-btn" data-open-modal="${sol.id}">
              ${escapeHtml(sol.name)}
            </button>
          </h3>
          <p class="pcard__desc">${escapeHtml(sol.summary)}</p>

          <select class="pcard__select" data-sol-select="${sol.id}" aria-label="Porte para ${escapeHtml(sol.name)}">
            ${sol.options
              .map(
                (o, i) => `<option value="${i}" ${i === idx ? 'selected' : ''}>${escapeHtml(o.label)}</option>`,
              )
              .join('')}
          </select>

          <div class="pcard__meta-box">
            <span class="pcard__meta-note" data-sol-note="${sol.id}">${escapeHtml(opt.referenceNote)}</span>
            <button type="button" class="pcard__detail-link" data-open-modal="${sol.id}">Detalhes</button>
          </div>

          <a
            href="${waHref}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn ${isMen ? 'btn--safety' : 'btn--whatsapp'} btn--sm btn--full"
            data-sol-wa="${sol.id}"
          >
            ${WA_ICON_SM}
            <span>${isMen ? 'Consultar Drone & Mentoria' : 'Orçamento no WhatsApp'}</span>
          </a>
        </div>
      </article>
    `;
  }

  function renderGrid(): void {
    if (!gridEl) return;
    const q = query.trim().toLowerCase();
    const filtered = KLAUS_SOLUTIONS.filter((s) => {
      if (activeSeg !== 'todos' && s.segment !== activeSeg) return false;
      if (!q) return true;
      return `${s.name} ${s.segmentLabel} ${s.substrates} ${s.summary}`.toLowerCase().includes(q);
    });

    const isFiltered = activeSeg !== 'todos' || q.length > 0;
    if (clearBtn) clearBtn.hidden = !isFiltered;
    if (countEl) {
      countEl.textContent =
        filtered.length === 1
          ? '1 solução especializada exibida'
          : `${filtered.length} soluções especializadas exibidas`;
    }

    if (filtered.length === 0) {
      gridEl.innerHTML = '';
      if (emptyEl) emptyEl.hidden = false;
      return;
    }
    if (emptyEl) emptyEl.hidden = true;
    gridEl.innerHTML = filtered.map(renderCard).join('');
  }

  function reset(): void {
    activeSeg = 'todos';
    query = '';
    if (searchInp) searchInp.value = '';
    syncControls();
    renderGrid();
  }

  headerStrip?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-hseg]');
    if (!btn) return;
    activeSeg = (btn.dataset.hseg as SegmentId) || 'todos';
    syncControls();
    renderGrid();
    document.getElementById('solucoes')?.scrollIntoView({ behavior: 'smooth' });
  });

  pillsEl?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-seg-pill]');
    if (!btn) return;
    activeSeg = (btn.dataset.segPill as SegmentId) || 'todos';
    syncControls();
    renderGrid();
  });

  searchInp?.addEventListener('input', () => {
    query = searchInp.value;
    renderGrid();
    if (query.trim().length === 2) {
      document.getElementById('solucoes')?.scrollIntoView({ behavior: 'smooth' });
    }
  });

  gridEl?.addEventListener('change', (e) => {
    const sel = (e.target as HTMLElement).closest<HTMLSelectElement>('[data-sol-select]');
    if (!sel) return;
    const sid = sel.dataset.solSelect ?? '';
    const idx = Number(sel.value || 0);
    const sol = KLAUS_SOLUTIONS.find((s) => s.id === sid);
    if (!sol) return;
    selectedOpt.set(sid, idx);

    const noteEl = gridEl.querySelector<HTMLElement>(`[data-sol-note="${sid}"]`);
    if (noteEl) noteEl.textContent = sol.options[idx]?.referenceNote ?? '';
    const waEl = gridEl.querySelector<HTMLAnchorElement>(`[data-sol-wa="${sid}"]`);
    if (waEl) waEl.href = buildSolutionWhatsAppUrl(sol, idx);
  });

  gridEl?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-open-modal]');
    if (btn?.dataset.openModal) {
      onOpenModal(btn.dataset.openModal);
    }
  });

  clearBtn?.addEventListener('click', reset);
  emptyReset?.addEventListener('click', reset);

  syncControls();
  renderGrid();
}

/* ==========================================================================
   FORMULÁRIOS DE ALTA CONVERSÃO -> WHATSAPP +55 48 9145-6151
   ========================================================================== */
function initConversionForms(): void {
  const b2bForm = document.getElementById('b2b-quote-form') as HTMLFormElement | null;
  b2bForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const type = (document.getElementById('b2b-type') as HTMLSelectElement).value;
    const area = (document.getElementById('b2b-area') as HTMLSelectElement).value;
    const height = (document.getElementById('b2b-height') as HTMLSelectElement).value;
    const city = (document.getElementById('b2b-city') as HTMLInputElement).value.trim();
    const company = (document.getElementById('b2b-company') as HTMLInputElement).value.trim();
    const notes = (document.getElementById('b2b-notes') as HTMLInputElement).value.trim();

    const lines = [
      'Olá, equipe Klaus! Gostaria de solicitar um *Orçamento de Limpeza Segura com Drones*:',
      `• *Responsável/Empresa:* ${company}`,
      `• *Cidade/UF:* ${city}`,
      `• *Tipo de Estrutura:* ${type}`,
      `• *Área estimada:* ${area}`,
      `• *Altura aproximada:* ${height}`,
    ];
    if (notes) lines.push(`• *Observações:* ${notes}`);

    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  });

  const menForm = document.getElementById('mentoria-form') as HTMLFormElement | null;
  menForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = (document.getElementById('men-name') as HTMLInputElement).value.trim();
    const city = (document.getElementById('men-city') as HTMLInputElement).value.trim();
    const timeline = (document.getElementById('men-timeline') as HTMLSelectElement).value;
    const profile = (document.getElementById('men-profile') as HTMLSelectElement).value;
    const question = (document.getElementById('men-question') as HTMLInputElement).value.trim();

    const lines = [
      'Olá, equipe Klaus! Tenho interesse em *Compra de Drone Homologado + Mentoria Regional* na minha cidade:',
      `• *Nome:* ${name}`,
      `• *Cidade/UF pretendida:* ${city}`,
      `• *Perfil atual:* ${profile}`,
      `• *Previsão de início:* ${timeline}`,
    ];
    if (question) lines.push(`• *Dúvida principal:* ${question}`);

    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  });
}

hydrateStaticSections();
initHeroQuickFinder();
const modal = initSolutionModal();
initHeroFloatingStage((id) => modal.openModal(id));
initSolutionsCatalog((id) => modal.openModal(id));
initConversionForms();
