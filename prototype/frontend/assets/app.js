const WHATSAPP_NUMBER = '5511941055353';

const PROJECTS = [
  {
    id: 'casa-jardins',
    title: 'Casa Jardins',
    category: 'residencial',
    categoryLabel: 'Residencial',
    photo: 'casaExterior1',
    gallery: ['casaExterior2', 'casaInterior1'],
    challenge: 'Integrar um programa amplo em lote estreito sem perder privacidade nem luz natural.',
    solution: 'Volumes em recuo progressivo, pátio central e brises de madeira que filtram o sol oeste.',
    quote: '“O espaço respira. Cada detalhe foi pensado para nossa rotina.” — Clientes J.S.'
  },
  {
    id: 'loft-pinheiros',
    title: 'Loft Pinheiros',
    category: 'interiores',
    categoryLabel: 'Interiores',
    photo: 'loftInterior',
    gallery: ['loftLiving', 'interiorJantar'],
    challenge: 'Unificar living, cozinha e home office em pé-direito duplo sem perder acústica.',
    solution: 'Plataforma em mezanino, painéis acústicos revestidos em linho e iluminação indireta em camadas.',
    quote: '“Transformou nosso apartamento em algo que parece editorial.” — Mariana F.'
  },
  {
    id: 'boutique-faria',
    title: 'Boutique Faria Lima',
    category: 'comercial',
    categoryLabel: 'Comercial',
    photo: 'comercialOffice',
    gallery: ['detalheMaterial', 'comercialLobby'],
    challenge: 'Criar identidade de marca em 180 m² com fluxo de clientes e exposição de produto.',
    solution: 'Eixo central em pedra natural, vitrines embutidas e luz rasante que valoriza texturas.',
    quote: '“Visitantes param na porta. O espaço vende sozinho.” — Ricardo P.'
  },
  {
    id: 'residencia-horizonte',
    title: 'Residência Horizonte',
    category: 'residencial',
    categoryLabel: 'Residencial',
    photo: 'casaPiscina',
    gallery: ['casaExterior1', 'casaExterior2'],
    challenge: 'Conectar áreas sociais ao jardim em terreno com declive acentuado.',
    solution: 'Plataformas escalonadas, piscina infinity e cobertura em lâminas de madeira cumaru.',
    quote: '“A casa e o jardim viraram um só lugar.” — Família Almeida'
  },
  {
    id: 'apartamento-itaim',
    title: 'Apartamento Itaim',
    category: 'interiores',
    categoryLabel: 'Interiores',
    photo: 'aptoLiving',
    gallery: ['aptoDetalhe', 'loftLiving'],
    challenge: 'Ampliar sensação espacial em planta compacta de 95 m².',
    solution: 'Marcenaria planejada em tom único, espelhos estratégicos e paleta monocromática quente.',
    quote: '“Parece o dobro do tamanho real.” — Clientes M. & T.'
  },
  {
    id: 'escritorio-criativo',
    title: 'Escritório Criativo',
    category: 'comercial',
    categoryLabel: 'Comercial',
    photo: 'comercialLobby',
    gallery: ['escritorioOpen', 'comercialOffice'],
    challenge: 'Acomodar 40 postos com áreas de colaboração e foco em open space ruidoso.',
    solution: 'Pods acústicos modulares, forro em ripas e zonas de convivência com biophilia.',
    quote: '“Produtividade subiu. O time ama trabalhar aqui.” — CEO Startup'
  }
];

let activeFilter = 'todos';
let triageStep = 0;

function setupTheme() {
  const root = document.documentElement;
  const toggle = document.querySelector('[data-theme-toggle]');
  const stored = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (stored) root.dataset.theme = stored;
  else if (prefersDark) root.dataset.theme = 'dark';

  toggle?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    localStorage.setItem('theme', next);
  });
}

function setupHeader() {
  const header = document.querySelector('[data-header]');
  const onScroll = () => header?.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function setupNavigation() {
  const toggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-navigation]');

  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });

  nav?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle?.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

function setupReveals() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function renderPortfolio(filter = 'todos') {
  const grid = document.querySelector('[data-portfolio-grid]');
  if (!grid) return;

  const items = filter === 'todos'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === filter);

  grid.innerHTML = items.map(project => `
    <article
      class="project-item"
      data-category="${project.category}"
      data-project-id="${project.id}"
      tabindex="0"
      role="button"
      aria-label="Ver projeto ${project.title}"
    >
      <div class="project-visual">
        ${buildImg(project.photo, project.title, {
          sizes: '(max-width: 900px) 100vw, 55vw',
          loading: 'lazy'
        })}
        <p class="project-quote">${project.quote}</p>
      </div>
      <div class="project-info">
        <span class="project-category">${project.categoryLabel}</span>
        <h3>${project.title}</h3>
        <p class="project-challenge"><strong>Desafio.</strong> ${project.challenge}</p>
        <p class="project-solution"><strong>Solução.</strong> ${project.solution}</p>
        <span class="project-link">Ver estudo de caso</span>
      </div>
    </article>
  `).join('');

  bindProjectClicks();
}

function bindProjectClicks() {
  document.querySelectorAll('.project-item').forEach(item => {
    const open = () => openCaseModal(item.dataset.projectId);
    item.addEventListener('click', open);
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function setupFilters() {
  const buttons = document.querySelectorAll('[data-filter]');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      if (filter === activeFilter) return;

      buttons.forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });

      activeFilter = filter;
      renderPortfolio(filter);
    });
  });
}

function openCaseModal(projectId) {
  const project = PROJECTS.find(p => p.id === projectId);
  const modal = document.getElementById('caseModal');
  const content = document.querySelector('[data-case-content]');
  if (!project || !modal || !content) return;

  const galleryHtml = (project.gallery || []).map(photoKey =>
    buildImg(photoKey, `${project.title} — detalhe`, {
      sizes: '(max-width: 960px) 100vw',
      loading: 'lazy'
    })
  ).join('');

  content.innerHTML = `
    <div class="case-hero">
      ${buildImg(project.photo, project.title, {
        sizes: '100vw',
        loading: 'eager',
        priority: true
      })}
    </div>
    <p class="eyebrow">${project.categoryLabel}</p>
    <h2 id="caseModalTitle">${project.title}</h2>
    <div class="case-block">
      <h4>Desafio</h4>
      <p>${project.challenge}</p>
    </div>
    <div class="case-block">
      <h4>Solução arquitetônica</h4>
      <p>${project.solution}</p>
    </div>
    <p class="project-quote" style="opacity:1;position:static;color:var(--text-muted);font-style:italic;margin:32px 0;">${project.quote}</p>
    <div class="case-gallery">${galleryHtml}</div>
  `;

  modal.showModal();
  document.body.style.overflow = 'hidden';
}

function setupModal() {
  const modal = document.getElementById('caseModal');
  const closeBtn = document.querySelector('[data-modal-close]');

  closeBtn?.addEventListener('click', () => closeModal());
  modal?.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  });
  modal?.addEventListener('cancel', e => {
    e.preventDefault();
    closeModal();
  });
}

function closeModal() {
  const modal = document.getElementById('caseModal');
  modal?.close();
  document.body.style.overflow = '';
}

function setupHeroMedia() {
  const video = document.querySelector('[data-hero-video]');
  const media = video?.closest('.hero-media');
  if (!media) return;

  const posterUrl = img('hero', 1920);
  video.poster = posterUrl;

  video.addEventListener('error', () => {
    media.classList.add('hero-fallback-image');
    media.style.backgroundImage = bgUrl('hero', 1920);
    video.style.display = 'none';
  });

  const fallbackImg = new Image();
  fallbackImg.src = posterUrl;
}

function setupTriage() {
  const form = document.getElementById('triageForm');
  if (!form) return;

  const steps = [...form.querySelectorAll('.triage-step')];
  const progress = form.querySelector('[data-progress]');
  const btnNext = form.querySelector('[data-triage-next]');
  const btnBack = form.querySelector('[data-triage-back]');
  const btnSubmit = form.querySelector('[data-triage-submit]');
  const total = steps.length;

  function updateUI() {
    steps.forEach((step, i) => step.classList.toggle('active', i === triageStep));
    if (progress) progress.style.width = `${((triageStep + 1) / total) * 100}%`;
    btnBack.hidden = triageStep === 0;
    btnNext.hidden = triageStep === total - 1;
    btnSubmit.hidden = triageStep !== total - 1;
  }

  function validateStep() {
    const current = steps[triageStep];
    const radios = current.querySelectorAll('input[type="radio"]');
    const text = current.querySelector('input[type="text"]');

    if (radios.length) {
      return [...radios].some(r => r.checked);
    }
    if (text) return text.value.trim().length > 2;
    return true;
  }

  btnNext?.addEventListener('click', () => {
    if (!validateStep()) {
      steps[triageStep].classList.add('shake');
      setTimeout(() => steps[triageStep].classList.remove('shake'), 400);
      return;
    }
    if (triageStep < total - 1) {
      triageStep++;
      updateUI();
    }
  });

  btnBack?.addEventListener('click', () => {
    if (triageStep > 0) {
      triageStep--;
      updateUI();
    }
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateStep()) return;

    const data = Object.fromEntries(new FormData(form).entries());
    const message = encodeURIComponent(
      `Olá! Gostaria de iniciar um projeto de arquitetura.\n\n` +
      `Tipo: ${data.type}\n` +
      `Localização: ${data.location}\n` +
      `Previsão de início: ${data.start}`
    );

    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).catch(() => {});

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank', 'noopener');
  });

  updateUI();
}

function setupYear() {
  const el = document.querySelector('[data-year]');
  if (el) el.textContent = new Date().getFullYear();
}

function init() {
  setupTheme();
  setupHeader();
  setupNavigation();
  setupReveals();
  setupHeroMedia();
  renderPortfolio();
  setupFilters();
  setupModal();
  setupTriage();
  setupYear();
}

document.addEventListener('DOMContentLoaded', init);
