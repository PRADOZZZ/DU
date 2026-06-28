const WHATSAPP_ATENDIMENTO = '5511941055353';

const FICHA_STEPS = {
  type: {
    question: 'Para começar: qual é o tipo do seu projeto?',
    options: ['Residencial', 'Comercial', 'Interiores', 'Reforma']
  },
  location: {
    question: 'Onde fica o imóvel ou terreno? (bairro e cidade)',
    input: true,
    placeholder: 'Ex: Pinheiros, São Paulo — SP'
  },
  start: {
    question: 'Quando você imagina dar início à obra ou reforma?',
    options: ['Imediato', '3 a 6 meses', 'Mais de 6 meses', 'Ainda explorando']
  },
  area: {
    question: 'Qual a metragem aproximada? Se não souber, pode escrever "não sei".',
    input: true,
    placeholder: 'Ex: 120 m² ou não sei'
  },
  detail: {
    question: 'O que você mais deseja com esse projeto? (estilo, necessidades, referências…)',
    input: true,
    placeholder: 'Ex: integrar cozinha e sala, tons neutros, muita luz natural…'
  },
  name: {
    question: 'Como prefere ser chamado(a)?',
    input: true,
    placeholder: 'Seu primeiro nome'
  },
  contact: {
    question: 'Deixe um e-mail ou WhatsApp para retorno (ou digite *pular*).',
    input: true,
    placeholder: 'seu@email.com ou (11) 99999-0000'
  }
};

const STEP_ORDER = ['type', 'location', 'start', 'area', 'detail', 'name', 'contact'];

const KNOWLEDGE = [
  {
    id: 'greeting',
    patterns: [/^(oi|olá|ola|hey|bom dia|boa tarde|boa noite|e aí|eae)\b/i],
    reply: () => 'Olá! Que bom ter você aqui. Sou a Numa, assistente do Atelier — especializado em arquitetura de alto padrão em São Paulo.'
  },
  {
    id: 'thanks',
    patterns: [/obrigad|valeu|agradeç/i],
    reply: ctx => ctx.userName
      ? `Por nada, ${ctx.userName}! Estamos à disposição.`
      : 'Por nada! Qualquer dúvida, é só chamar.'
  },
  {
    id: 'bye',
    patterns: [/tchau|até mais|ate mais|flw|falou/i],
    reply: () => 'Até breve! Quando quiser retomar, estarei por aqui — ou fale direto no WhatsApp (11) 94105-5353.'
  },
  {
    id: 'process',
    patterns: [/processo|etapas?|como funciona|como trabalh|metodologia/i],
    reply: () => 'Trabalhamos em 4 etapas claras:\n\n① **Briefing** — entendemos seu estilo de vida e expectativas\n② **Estudo preliminar** — conceito, volumetria e referências visuais\n③ **Projeto executivo** — plantas, cortes e especificações para obra\n④ **Acompanhamento** — visitas e alinhamento com fornecedores\n\nCada fase só avança com sua aprovação.'
  },
  {
    id: 'timeline',
    patterns: [/prazo|tempo|demora|quanto tempo|duracao|duração/i],
    reply: () => 'Prazos dependem do escopo. Em média:\n• Estudo preliminar: **4 a 8 semanas**\n• Projeto executivo: **8 a 16 semanas**\n• Acompanhamento: conforme cronograma da obra\n\nNa sua ficha registramos a urgência para a equipe priorizar corretamente.'
  },
  {
    id: 'price',
    patterns: [/valor|preço|preco|custo|orçamento|orcamento|quanto custa|investimento|tabela/i],
    reply: () => 'O investimento varia com metragem, complexidade e nível de acabamento — não trabalhamos com pacotes genéricos.\n\nApós sua ficha, agendamos uma conversa para entender o escopo e apresentar uma **proposta personalizada**, sem compromisso.'
  },
  {
    id: 'residential',
    patterns: [/residencial|casa|apartamento|sobrado|cobertura|moradia/i],
    reply: ctx => {
      ctx.hints.type = 'Residencial';
      return 'Projetos residenciais são nossa especialidade: do conceito arquitetônico à especificação de interiores, sempre com foco em luz, privacidade e materialidade atemporal.';
    }
  },
  {
    id: 'commercial',
    patterns: [/comercial|loja|retail|escritório|escritorio|corporativo|clínica|clinica/i],
    reply: ctx => {
      ctx.hints.type = 'Comercial';
      return 'Em espaços comerciais equilibramos **identidade de marca**, fluxo de clientes e normas técnicas — sem abrir mão da experiência sensorial do ambiente.';
    }
  },
  {
    id: 'interiors',
    patterns: [/interior|decoração|decoracao|ambientes|marcenaria|reforma interna/i],
    reply: ctx => {
      ctx.hints.type = 'Interiores';
      return 'Em interiores cuidamos de marcenaria planejada, iluminação em camadas e paleta de materiais — cada detalhe reforça o conceito do projeto.';
    }
  },
  {
    id: 'renovation',
    patterns: [/reforma|reformar|retrofit|ampliação|ampliacao/i],
    reply: ctx => {
      ctx.hints.type = 'Reforma';
      return 'Reformas exigem leitura cuidadosa da estrutura existente. Fazemos levantamento, propomos intervenções viáveis e acompanhamos a execução para evitar surpresas.';
    }
  },
  {
    id: 'location_sp',
    patterns: [/são paulo|sao paulo|atende|região|regiao|bairro/i],
    reply: () => 'Atendemos São Paulo capital e região metropolitana. O endereço do escritório fica na Rua Oscar Freire, 1200 — Jardins. Projetos em outras cidades são avaliados caso a caso.'
  },
  {
    id: 'portfolio',
    patterns: [/portfólio|portfolio|projetos|obras|referência|referencia|fotos/i],
    reply: () => 'Nosso portfólio no site reúne estudos de caso selecionados — residenciais, comerciais e interiores. Role até **Portfólio** ou peça o link de um tipo específico que te interesse.'
  },
  {
    id: 'team',
    patterns: [/equipe|arquiteto|quem são|quem sao|fundador/i],
    reply: () => 'O Atelier Numa é liderado por arquitetos com foco em projetos autorais de alto padrão. No site, na seção **Manifesto**, você conhece nossa filosofia e parte da equipe.'
  },
  {
    id: 'cau',
    patterns: [/cau|registro|legal|habite|aprovação|prefeitura/i],
    reply: () => 'Todos os projetos seguem normas técnicas e legislação vigente. O escritório está registrado no **CAU/SP** e orientamos sobre aprovações na prefeitura quando necessário.'
  },
  {
    id: 'start_project',
    patterns: [/começar|comecar|contratar|quero projeto|iniciar|marcar|agendar|reunião|reuniao|visita/i],
    reply: ctx => {
      if (Object.keys(ctx.hints).length >= 2) {
        return 'Pelo que você contou, já tenho um bom panorama! Posso montar sua ficha completa em menos de 2 minutos — é o caminho mais rápido para falar com a equipe.';
      }
      return 'O primeiro passo é um briefing rápido. Posso montar sua **ficha de atendimento** agora — em seguida você envia tudo pelo WhatsApp para (11) 94105-5353.';
    },
    suggestFicha: true
  },
  {
    id: 'materials',
    patterns: [/material|madeira|pedra|concreto|vidro|acabamento|revestimento/i],
    reply: () => 'Priorizamos materialidade honesta: madeira natural, pedras, concreto aparente e metais com pátina. A escolha depende do conceito, do clima e da manutenção que você deseja.'
  },
  {
    id: 'sustainability',
    patterns: [/sustentável|sustentavel|eco|verde|energia|solar|ventilação|ventilacao/i],
    reply: () => 'Integramos insolação, ventilação cruzada e especificações eficientes quando o projeto permite — conforto térmico e economia a longo prazo fazem parte do conceito.'
  }
];

const Assistant = {
  open: false,
  started: false,
  mode: null,
  stepIndex: 0,
  ficha: {},
  context: {
    userName: null,
    history: [],
    lastIntent: null,
    hints: {},
    messageCount: 0
  },
  typingTimer: null,
  els: {},

  init() {
    this.els = {
      root: document.querySelector('[data-assistant-root]'),
      toggle: document.querySelector('[data-assistant-toggle]'),
      panel: document.querySelector('[data-assistant-panel]'),
      close: document.querySelector('[data-assistant-close]'),
      messages: document.querySelector('[data-assistant-messages]'),
      quick: document.querySelector('[data-assistant-quick]'),
      form: document.querySelector('[data-assistant-form]'),
      input: document.querySelector('[data-assistant-input]')
    };
    if (!this.els.root) return;

    this.els.toggle?.addEventListener('click', () => this.togglePanel());
    this.els.close?.addEventListener('click', () => this.closePanel());
    this.els.form?.addEventListener('submit', e => {
      e.preventDefault();
      this.handleUserText(this.els.input.value.trim());
      this.els.input.value = '';
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && this.open) this.closePanel();
    });
  },

  togglePanel() {
    this.open ? this.closePanel() : this.openPanel();
  },

  openPanel() {
    this.open = true;
    this.els.panel.hidden = false;
    this.els.panel.classList.add('open');
    this.els.toggle?.setAttribute('aria-expanded', 'true');
    this.els.toggle?.classList.add('active');

    if (!this.started) {
      this.started = true;
      const hour = new Date().getHours();
      const period = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';
      setTimeout(() => this.botSay(
        `${period}! Sou a **Numa**, assistente do Atelier Numa — arquitetura de alto padrão em São Paulo.\n\nPosso montar sua ficha para a equipe, tirar dúvidas sobre processo e prazos, ou te direcionar ao WhatsApp.`,
        () => this.showQuick([
          { label: '📋 Montar minha ficha', action: () => this.startFicha() },
          { label: '💬 Tirar uma dúvida', action: () => this.startFreeChat() },
          { label: '📱 Falar no WhatsApp', action: () => this.redirectWhatsApp(this.buildPartialFicha('Contato direto pelo site')) }
        ])
      ), 350);
    }
    this.els.input?.focus();
  },

  closePanel() {
    this.open = false;
    this.els.panel?.classList.remove('open');
    this.els.toggle?.setAttribute('aria-expanded', 'false');
    this.els.toggle?.classList.remove('active');
    setTimeout(() => { if (!this.open) this.els.panel.hidden = true; }, 350);
  },

  normalize(text) {
    return text
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  },

  parseMarkdown(text) {
    return text
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');
  },

  showTyping() {
    const el = document.createElement('div');
    el.className = 'msg msg-bot msg-typing';
    el.innerHTML = '<span></span><span></span><span></span>';
    this.els.messages.appendChild(el);
    this.scrollMessages();
    return el;
  },

  removeTyping(el) { el?.remove(); },

  botSay(text, afterDelay, useMarkdown = true) {
    const typing = this.showTyping();
    clearTimeout(this.typingTimer);
    const delay = 450 + Math.min(text.replace(/\*\*/g, '').length * 6, 1100);
    this.typingTimer = setTimeout(() => {
      this.removeTyping(typing);
      if (useMarkdown) this.addMessage('bot', '', this.parseMarkdown(text));
      else this.addMessage('bot', text);
      if (typeof afterDelay === 'function') afterDelay();
    }, delay);
  },

  addMessage(role, text, html) {
    const el = document.createElement('div');
    el.className = `msg msg-${role}`;
    if (html) el.innerHTML = html;
    else el.textContent = text;
    this.els.messages.appendChild(el);
    this.scrollMessages();
  },

  addUserMessage(text) {
    this.addMessage('user', text);
    this.context.history.push({ role: 'user', text, at: Date.now() });
    this.context.messageCount++;
  },

  scrollMessages() {
    const box = this.els.messages;
    requestAnimationFrame(() => { box.scrollTop = box.scrollHeight; });
  },

  showQuick(items) {
    const wrap = this.els.quick;
    wrap.hidden = false;
    wrap.innerHTML = '';
    items.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quick-chip';
      btn.textContent = item.label;
      btn.addEventListener('click', () => {
        wrap.hidden = true;
        wrap.innerHTML = '';
        if (item.label && !item.silent) this.addUserMessage(item.label.replace(/^[^\s]+\s/, ''));
        item.action();
      });
      wrap.appendChild(btn);
    });
  },

  hideQuick() {
    this.els.quick.hidden = true;
    this.els.quick.innerHTML = '';
  },

  /* ─── Extração inteligente de entidades ─── */
  extractEntities(text) {
    const n = this.normalize(text);
    const entities = {};

    if (/residencial|casa|apartamento|sobrado|cobertura/.test(n)) entities.type = 'Residencial';
    else if (/comercial|loja|escritorio|escritório|clinica|clínica/.test(n)) entities.type = 'Comercial';
    else if (/interior|decoração|decoracao|ambiente/.test(n)) entities.type = 'Interiores';
    else if (/reforma|reformar|retrofit/.test(n)) entities.type = 'Reforma';

    const areaMatch = text.match(/(\d{2,4})\s*(m2|m²|metros|metro)/i);
    if (areaMatch) entities.area = `${areaMatch[1]} m²`;
    else if (/nao sei|não sei|nao tenho|não tenho/.test(n)) entities.area = 'Não informado';

    if (/imediato|urgente|agora|ja|já/.test(n)) entities.start = 'Imediato';
    else if (/3\s*a\s*6|trimestre|proximos meses|próximos meses/.test(n)) entities.start = '3 a 6 meses';
    else if (/mais de 6|ano que vem|sem pressa|futuro|depois/.test(n)) entities.start = 'Mais de 6 meses';
    else if (/explorando|pesquisando|ainda nao|ainda não|só olhando|so olhando/.test(n)) entities.start = 'Ainda explorando';

    const emailMatch = text.match(/[\w.+-]+@[\w.-]+\.\w{2,}/);
    if (emailMatch) entities.contact = emailMatch[0];

    const phoneMatch = text.match(/\(?\d{2}\)?\s*9?\d{4}[-\s]?\d{4}/);
    if (phoneMatch) entities.contact = phoneMatch[0];

    const locPatterns = [
      /(?:em|no|na)\s+([a-záàâãéêíóôõúç\s]+(?:,\s*)?(?:são paulo|sao paulo|sp))/i,
      /(jardins|pinheiros|itaim|vila nova|moema|higienópolis|higienopolis|brooklin|morumbi|alphaville|perdizes|vila madalena)[^,.]*/i
    ];
    for (const p of locPatterns) {
      const m = text.match(p);
      if (m) {
        entities.location = m[1].trim().replace(/\s+/g, ' ');
        if (!/sp|são paulo|sao paulo/i.test(entities.location)) {
          entities.location += ', São Paulo — SP';
        }
        break;
      }
    }

    return entities;
  },

  detectIntent(text) {
    const normalized = this.normalize(text);
    let best = { id: null, score: 0 };

    for (const item of KNOWLEDGE) {
      for (const pattern of item.patterns) {
        if (pattern.test(text) || pattern.test(normalized)) {
          const score = 1 + (pattern.source.length / 20);
          if (score > best.score) best = { id: item.id, score, item };
        }
      }
    }

    if (this.context.lastIntent && /^(e |mas |e o|e a|e os|e as)/i.test(text)) {
      const follow = KNOWLEDGE.find(k => k.id === this.context.lastIntent);
      if (follow) return { item: follow, followUp: true };
    }

    return best.item ? { item: best.item } : null;
  },

  async getSmartReply(text) {
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          context: {
            userName: this.context.userName,
            hints: this.context.hints,
            lastIntent: this.context.lastIntent,
            mode: this.mode
          }
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.reply) return data.reply;
      }
    } catch { /* fallback local */ }
    return null;
  },

  async respondFreeChat(text) {
    const entities = this.extractEntities(text);
    Object.assign(this.context.hints, entities);

    const wantsFicha = /\b(ficha|briefing|formulario|formulário|preencher|montar minha|quero contratar|iniciar projeto)\b/i.test(text)
      || (entities.type && entities.location);

    if (wantsFicha && (entities.type || entities.location || /ficha|briefing|contratar/i.test(text))) {
      this.addUserMessage(text);
      const prefill = Object.keys(entities).length;
      this.botSay(
        prefill >= 2
          ? 'Perfeito — já entendi parte do seu projeto. Vou completar sua ficha com o que falta.'
          : 'Vamos montar sua ficha agora.',
        () => this.startFicha(entities)
      );
      return;
    }

    const detected = this.detectIntent(text);
    let reply = await this.getSmartReply(text);

    if (!reply && detected?.item) {
      reply = detected.item.reply(this.context);
      this.context.lastIntent = detected.item.id;
      if (detected.item.suggestFicha) {
        this.addUserMessage(text);
        this.botSay(reply, () => this.showQuick([
          { label: 'Montar minha ficha', action: () => this.startFicha(this.context.hints) },
          { label: 'Outra dúvida', action: () => {}, silent: true }
        ]));
        return;
      }
    }

    if (!reply) {
      const hints = this.context.hints;
      if (hints.type && !hints.location) {
        reply = `Entendi que é um projeto **${hints.type}**. Para te orientar melhor: em qual região fica o imóvel?`;
      } else if (this.context.messageCount <= 2) {
        reply = 'Posso ajudar com **processo**, **prazos**, **investimento**, tipos de projeto ou montar sua ficha para a equipe. O que gostaria de saber?';
      } else {
        reply = 'Para um atendimento preciso, o ideal é montar sua **ficha** — leva cerca de 2 minutos e nossa equipe recebe tudo organizado no WhatsApp.';
      }
    }

    this.addUserMessage(text);
    this.context.history.push({ role: 'bot', text: reply });

    this.botSay(reply, () => {
      const chips = [
        { label: 'Como funciona o processo?', action: () => this.handleFreeShortcut('Como funciona o processo?') },
        { label: 'Quanto tempo demora?', action: () => this.handleFreeShortcut('Qual o prazo médio?') },
        { label: 'Montar minha ficha', action: () => this.startFicha(this.context.hints) }
      ];
      this.showQuick(chips);
    });
  },

  handleFreeShortcut(text) {
    this.hideQuick();
    this.respondFreeChat(text);
  },

  startFicha(prefill = {}) {
    this.mode = 'ficha';
    this.stepIndex = 0;
    this.ficha = { createdAt: new Date().toISOString(), ...prefill };

    Object.keys(prefill).forEach(key => {
      if (STEP_ORDER.includes(key) && prefill[key]) {
        const idx = STEP_ORDER.indexOf(key);
        if (idx >= this.stepIndex) this.stepIndex = idx + 1;
      }
    });

    if (Object.keys(prefill).length) {
      const summary = [
        prefill.type && `tipo: **${prefill.type}**`,
        prefill.location && `local: **${prefill.location}**`,
        prefill.area && `${prefill.area}`,
        prefill.start && `início: **${prefill.start}**`
      ].filter(Boolean).join(' · ');

      this.botSay(`Anotei o que você já compartilhou (${summary}). Só preciso de mais alguns detalhes:`, () => this.askCurrentStep());
    } else {
      this.askCurrentStep();
    }
  },

  startFreeChat() {
    this.mode = 'free';
    this.botSay(
      'Fique à vontade! Pergunte sobre processo, prazos, investimento ou tipo de projeto.\n\nA qualquer momento digite **"ficha"** ou descreva seu projeto em uma frase — eu tento entender e adiantar o briefing.',
      () => this.showQuick([
        { label: 'Como funciona?', action: () => this.handleFreeShortcut('Como funciona o processo?') },
        { label: 'Quanto custa?', action: () => this.handleFreeShortcut('Quanto custa um projeto?') },
        { label: 'Quero reformar meu ap', action: () => this.handleFreeShortcut('Quero reformar meu apartamento em São Paulo') }
      ])
    );
  },

  getAcknowledgment(key, value) {
    const name = this.context.userName || this.ficha.name;
    const acks = {
      type: [
        `Ótima escolha — projetos **${value}** são um dos nossos focos.`,
        `Perfeito. Trabalhamos bastante com **${value}**.`
      ],
      location: [
        `Anotado: **${value}**. A região influencia muito na insolação e no partido do projeto.`,
        `**${value}** — região registrada. Isso ajuda muito no primeiro estudo.`
      ],
      start: [
        `Entendido: início **${value}**. Vamos alinhar expectativas com a equipe.`,
        `Previsão **${value}** — anotado para priorização do cronograma.`
      ],
      area: [
        value.toLowerCase().includes('nao') || value.toLowerCase().includes('não')
          ? 'Sem problema — a metragem pode ser definida depois na visita técnica.'
          : `**${value}** — boa referência para dimensionar o escopo.`
      ],
      detail: [
        name
          ? `${name}, adorei o direcionamento. Isso já dá uma ótima base para o briefing.`
          : 'Excelente — essa visão já orienta muito o primeiro encontro.',
        'Perfeito. Vou incluir isso na ficha para a equipe se preparar.'
      ],
      name: [
        `Prazer, **${value}**! Só mais uma pergunta rápida.`,
        `Obrigada, **${value}**! Quase finalizando.`
      ],
      contact: [
        'Contato registrado. Estamos quase lá!',
        'Perfeito — a equipe terá como retornar.'
      ]
    };
    const list = acks[key] || ['Anotado!'];
    return list[Math.floor(Math.random() * list.length)];
  },

  askCurrentStep() {
    const key = STEP_ORDER[this.stepIndex];
    const step = FICHA_STEPS[key];
    if (!step) {
      this.finishFicha();
      return;
    }

    if (this.ficha[key]) {
      this.stepIndex++;
      this.askCurrentStep();
      return;
    }

    const prefix = this.stepIndex > 0 ? '' : '';
    this.botSay(prefix + step.question, () => {
      if (step.options) {
        this.showQuick([
          ...step.options.map(opt => ({
            label: opt,
            action: () => this.saveStep(key, opt)
          })),
          ...(key === 'contact' ? [] : [])
        ]);
        this.els.input.placeholder = 'Ou digite com suas palavras…';
      } else {
        this.hideQuick();
        this.els.input.placeholder = step.placeholder || 'Digite aqui…';
        this.els.input.focus();
      }
    });
  },

  validateStep(key, text) {
    const n = this.normalize(text);

    if (key === 'location' && text.length < 4) {
      return 'Me conta o **bairro e a cidade** — isso é essencial para avaliarmos viabilidade e deslocamento.';
    }
    if (key === 'detail' && text.length < 12) {
      return 'Pode detalhar um pouco mais? Estilo, ambientes, necessidades… Quanto mais contexto, melhor o atendimento.';
    }
    if (key === 'name') {
      if (text.length < 2) return 'Como prefere ser chamado(a)? Só o primeiro nome já basta.';
      if (/\d{3,}/.test(text)) return 'Por favor, informe apenas seu nome.';
    }
    if (key === 'contact' && !/^pular$/i.test(text.trim())) {
      const hasEmail = /@/.test(text);
      const hasPhone = /\d{10,}/.test(text.replace(/\D/g, ''));
      if (!hasEmail && !hasPhone) {
        return 'Informe um **e-mail** ou **telefone** válido, ou digite *pular* para seguir sem contato.';
      }
    }
    if (key === 'start' && stepHasOptions(key)) {
      const mapped = this.mapStartOption(text);
      if (mapped) return { ok: true, value: mapped };
    }
    if (key === 'type' && stepHasOptions(key)) {
      const mapped = this.mapTypeOption(text);
      if (mapped) return { ok: true, value: mapped };
    }
    return { ok: true, value: text.trim() };
  },

  mapTypeOption(text) {
    const n = this.normalize(text);
    if (/resid|cas|apart|sobrad/.test(n)) return 'Residencial';
    if (/comerc|loja|escrit|clinic/.test(n)) return 'Comercial';
    if (/interior|decor|ambiente/.test(n)) return 'Interiores';
    if (/reform/.test(n)) return 'Reforma';
    return FICHA_STEPS.type.options.find(o => this.normalize(o) === n) || null;
  },

  mapStartOption(text) {
    const n = this.normalize(text);
    if (/imediato|urgente|agora|ja/.test(n)) return 'Imediato';
    if (/3|4|5|6|trimestre/.test(n)) return '3 a 6 meses';
    if (/mais|ano|7|8|9|futuro|depois/.test(n)) return 'Mais de 6 meses';
    if (/explor|pesquis|nao sei|não sei|olhando/.test(n)) return 'Ainda explorando';
    return FICHA_STEPS.start.options.find(o => this.normalize(o) === n) || null;
  },

  saveStep(key, value) {
    const trimmed = value.trim();
    if (key === 'contact' && /^pular$/i.test(trimmed)) {
      this.ficha[key] = '';
    } else {
      this.ficha[key] = trimmed;
    }
    if (key === 'name') this.context.userName = trimmed.split(' ')[0];

    const ack = this.getAcknowledgment(key, this.ficha[key] || trimmed);
    this.stepIndex++;

    this.botSay(ack, () => this.askCurrentStep());
  },

  handleUserText(text) {
    if (!text) return;
    this.hideQuick();

    const cmd = this.normalize(text);
    if (/^(cancelar|sair|reiniciar|recomeçar|recomecar)$/.test(cmd)) {
      this.addUserMessage(text);
      this.mode = null;
      this.stepIndex = 0;
      this.ficha = {};
      this.botSay('Sem problemas — recomeçamos do zero. Como posso ajudar?', () => this.showQuick([
        { label: 'Montar minha ficha', action: () => this.startFicha() },
        { label: 'Tirar uma dúvida', action: () => this.startFreeChat() }
      ]));
      return;
    }

    if (this.mode === 'done') {
      this.addUserMessage(text);
      if (/enviar|whatsapp|whats|mandar/i.test(text)) {
        this.redirectWhatsApp(this.buildFichaText());
      } else {
        this.botSay('Toque em **"Enviar ficha no WhatsApp"** ou digite *enviar* para falar com a equipe no **(11) 94105-5353**.');
      }
      return;
    }

    if (this.mode === 'free' || !this.mode) {
      if (!this.mode) this.mode = 'free';
      this.respondFreeChat(text);
      return;
    }

    if (this.mode === 'ficha') {
      const key = STEP_ORDER[this.stepIndex];
      const step = FICHA_STEPS[key];
      if (!step) return;

      this.addUserMessage(text);

      const validation = this.validateStep(key, text);
      if (typeof validation === 'string') {
        this.botSay(validation);
        return;
      }

      const finalValue = validation.value || text.trim();

      if (step.options) {
        const mapped = key === 'type' ? this.mapTypeOption(text) : key === 'start' ? this.mapStartOption(text) : null;
        if (mapped) {
          this.saveStep(key, mapped);
          return;
        }
        const exact = step.options.find(o => this.normalize(o) === this.normalize(text));
        if (exact) {
          this.saveStep(key, exact);
          return;
        }
        if (key === 'type') {
          this.saveStep(key, finalValue);
          return;
        }
        this.botSay(`Escolha uma das opções ou descreva de outra forma — por exemplo: "${step.options[0]}".`);
        this.showQuick(step.options.map(opt => ({
          label: opt,
          action: () => this.saveStep(key, opt)
        })));
        return;
      }

      this.saveStep(key, finalValue);
    }
  },

  buildFichaText() {
    const f = this.ficha;
    const lines = [
      '📋 *FICHA DE ATENDIMENTO — Atelier Numa*',
      '',
      f.name ? `👤 *Nome:* ${f.name}` : null,
      f.type ? `📁 *Tipo:* ${f.type}` : null,
      f.location ? `📍 *Local:* ${f.location}` : null,
      f.start ? `📅 *Início previsto:* ${f.start}` : null,
      f.area ? `📐 *Metragem:* ${f.area}` : null,
      f.detail ? `🎯 *O que busca:*\n${f.detail}` : null,
      f.contact ? `📞 *Contato:* ${f.contact}` : null,
      '',
      '_Enviado pela assistente Numa (site)_'
    ].filter(Boolean);
    return lines.join('\n');
  },

  buildPartialFicha(note) {
    const h = this.context.hints;
    return [
      '📋 *Contato via site — Atelier Numa*',
      '',
      note ? `💬 *Mensagem:* ${note}` : null,
      h.type ? `📁 *Interesse:* ${h.type}` : null,
      h.location ? `📍 *Local:* ${h.location}` : null,
      '',
      '_Assistente Numa_'
    ].filter(Boolean).join('\n');
  },

  finishFicha() {
    this.mode = 'done';
    const name = this.ficha.name ? `, ${this.escape(this.ficha.name)}` : '';

    const summaryHtml = `
      <div class="ficha-summary">
        <p><strong>Ficha concluída${name}!</strong></p>
        <ul>
          ${this.ficha.name ? `<li><strong>Nome:</strong> ${this.escape(this.ficha.name)}</li>` : ''}
          <li><strong>Tipo:</strong> ${this.escape(this.ficha.type)}</li>
          <li><strong>Local:</strong> ${this.escape(this.ficha.location)}</li>
          <li><strong>Início:</strong> ${this.escape(this.ficha.start)}</li>
          <li><strong>Metragem:</strong> ${this.escape(this.ficha.area || 'A definir')}</li>
          <li><strong>Busca:</strong> ${this.escape(this.ficha.detail)}</li>
          ${this.ficha.contact ? `<li><strong>Contato:</strong> ${this.escape(this.ficha.contact)}</li>` : ''}
        </ul>
        <p class="ficha-note">Envie pelo WhatsApp <strong>(11) 94105-5353</strong> — a equipe responde em horário comercial.</p>
      </div>
    `;

    this.botSay(
      `Pronto${name}! Sua ficha está organizada. Nossa equipe receberá todas as informações assim que você enviar:`,
      () => {
        this.addMessage('bot', '', summaryHtml);
        this.showQuick([
          {
            label: '✓ Enviar ficha no WhatsApp',
            action: () => this.redirectWhatsApp(this.buildFichaText())
          },
          {
            label: 'Corrigir informações',
            action: () => {
              this.ficha = { createdAt: new Date().toISOString() };
              this.stepIndex = 0;
              this.mode = 'ficha';
              this.botSay('Sem problema — vamos revisar desde o início.', () => this.askCurrentStep());
            }
          }
        ]);
      }
    );

    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ source: 'assistant-numa', ...this.ficha })
    }).catch(() => {});
  },

  redirectWhatsApp(messageText) {
    const url = `https://wa.me/${WHATSAPP_ATENDIMENTO}?text=${encodeURIComponent(messageText)}`;
    this.botSay('Abrindo o WhatsApp com sua ficha pronta… ⏳', () => {
      window.open(url, '_blank', 'noopener');
      this.showQuick([
        { label: 'Abrir WhatsApp de novo', action: () => window.open(url, '_blank', 'noopener'), silent: true }
      ]);
    });
  },

  escape(str) {
    const d = document.createElement('div');
    d.textContent = str || '';
    return d.innerHTML;
  }
};

function stepHasOptions(key) {
  return Boolean(FICHA_STEPS[key]?.options);
}

document.addEventListener('DOMContentLoaded', () => Assistant.init());
