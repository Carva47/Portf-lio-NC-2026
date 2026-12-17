/* =====================================================================
   Portfólio — lógica
   • Lê window.PORTFOLIO (data/data.js)
   • Classifica automaticamente por área quando "area" está vazia
   • Gera filtros, estatísticas, agrupamento de certificados e modal
   • Carrossel de conquistas (badges) antes do rodapé
   ===================================================================== */
(() => {
  'use strict';
  const BASE = window.PORTFOLIO || { perfil: {}, projectos: [], certificados: [], areas: {} };
  const LS_TEMA = 'portfolio_tema';
  const LS_LANG = 'portfolio_lang';
  const EN = window.PORTFOLIO_EN || {};

  /* ---------- idioma (PT / EN) ---------- */
  const UI = {
    pt: {
      skip: 'Saltar para o conteúdo', n_sobre: 'Sobre', n_comp: 'Competências', n_proj: 'Projectos', n_cert: 'Certificados', n_exp: 'Experiência', n_conq: 'Conquistas', n_cont: 'Contacto',
      tema: 'Alternar tema', inicio: 'Início', principal: 'Principal', menu: 'Abrir menu', stats: 'Resumo em números', f_proj: 'Filtrar projectos por área', f_cert: 'Filtrar certificados por área', carrossel: 'Carrossel de conquistas', fechar: 'Fechar',
      ver_proj: 'Ver projectos', contactar: 'Contactar', cv: 'Descarregar CV',
      t_sobre: 'Sobre mim', t_comp: 'Competências', t_proj: 'Projectos', t_cert: 'Certificados', t_exp: 'Experiência', t_conv: 'Vamos conversar', t_conq: 'Conquistas', formacao: 'Formação',
      sub_proj: 'Análise de dados, dashboards e automação de reporting. Organizados automaticamente por área.', sub_cert: 'Formação contínua agrupada por área de conhecimento.', sub_conq: 'Badges, distinções e marcos da minha jornada.',
      pesq: 'Pesquisar projectos', pesq_ph: 'Pesquisar projectos, ferramentas…', vazio_proj: 'Nenhum projecto encontrado para este filtro.', vazio_cert: 'Ainda não há certificados adicionados.', topo: 'Voltar ao topo ↑',
      todos: 'Todos', destaque: '★ Destaque', detalhes: 'Ver detalhes →', resultado: 'Resultado / impacto', ferramentas: 'Ferramentas', abrir: 'Abrir projecto ↗',
      cert_k: 'CERTIFICADO', cert_1: 'certificado', cert_n: 'certificados', ver_cert: 'Ver certificado', ver_cert_l: 'Ver certificado ↗',
      s_proj: 'Projectos', s_cert: 'Certificados', s_areas: 'Áreas de actuação', s_horas: 'Horas de formação',
      pausar: '⏸ Pausar', retomar: '▶ Retomar', contacto_txt: 'Tens um projecto de dados, reporting ou automação? Fala comigo.', breve: 'Contactos disponíveis em breve.',
      direitos: 'Todos os direitos reservados.', meta_desc: 'Portfólio de Nvuala Carvalho Canvula: projectos de análise de dados, reporting, Power BI, SQL, SAP e certificações profissionais.',
      lang_aria: 'Mudar para English', lang_btn: 'EN', port: 'Portfólio', meses: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']
    },
    en: {
      skip: 'Skip to content', n_sobre: 'About', n_comp: 'Skills', n_proj: 'Projects', n_cert: 'Certificates', n_exp: 'Experience', n_conq: 'Achievements', n_cont: 'Contact',
      tema: 'Toggle theme', inicio: 'Home', principal: 'Main', menu: 'Open menu', stats: 'Summary in numbers', f_proj: 'Filter projects by area', f_cert: 'Filter certificates by area', carrossel: 'Achievements carousel', fechar: 'Close',
      ver_proj: 'View projects', contactar: 'Get in touch', cv: 'Download CV',
      t_sobre: 'About me', t_comp: 'Skills', t_proj: 'Projects', t_cert: 'Certificates', t_exp: 'Experience', t_conv: "Let's talk", t_conq: 'Achievements', formacao: 'Education',
      sub_proj: 'Data analysis, dashboards and reporting automation. Automatically organised by area.', sub_cert: 'Continuous learning grouped by area of knowledge.', sub_conq: 'Badges, distinctions and milestones from my journey.',
      pesq: 'Search projects', pesq_ph: 'Search projects, tools…', vazio_proj: 'No projects found for this filter.', vazio_cert: 'No certificates added yet.', topo: 'Back to top ↑',
      todos: 'All', destaque: '★ Featured', detalhes: 'View details →', resultado: 'Result / impact', ferramentas: 'Tools', abrir: 'Open project ↗',
      cert_k: 'CERTIFICATE', cert_1: 'certificate', cert_n: 'certificates', ver_cert: 'View certificate', ver_cert_l: 'View certificate ↗',
      s_proj: 'Projects', s_cert: 'Certificates', s_areas: 'Areas of expertise', s_horas: 'Training hours',
      pausar: '⏸ Pause', retomar: '▶ Resume', contacto_txt: 'Have a data, reporting or automation project? Get in touch.', breve: 'Contact details coming soon.',
      direitos: 'All rights reserved.', meta_desc: 'Portfolio of Nvuala Carvalho Canvula: data analysis projects, reporting, Power BI, SQL, SAP and professional certifications.',
      lang_aria: 'Mudar para Português', lang_btn: 'PT', port: 'Portfolio', meses: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    }
  };
  let lang = 'pt';
  try { const s = localStorage.getItem(LS_LANG); lang = s === 'en' || s === 'pt' ? s : (/^en/i.test(navigator.language || '') ? 'en' : 'pt'); } catch {}
  const t = (k) => (UI[lang] && UI[lang][k]) ?? UI.pt[k] ?? k;
  const isEn = () => lang === 'en';
  const areaLabel = (a) => (isEn() && (EN.areas || {})[a]) || a;
  const byIdx = (arr, ov) => (arr || []).map((x, i) => ({ ...x, ...((ov || [])[i] || {}) }));
  function perfilL() {
    const p = BASE.perfil || {};
    if (!isEn() || !EN.perfil) return p;
    const o = EN.perfil;
    return { ...p, ...o, formacao: byIdx(p.formacao, o.formacao), experiencia: byIdx(p.experiencia, o.experiencia) };
  }
  const conquistasL = () => isEn() ? byIdx(BASE.conquistas, EN.conquistas) : (BASE.conquistas || []);
  function aplicarIdioma() {
    document.documentElement.lang = isEn() ? 'en' : 'pt-AO';
    document.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = t(n.dataset.i18n); });
    document.querySelectorAll('[data-i18n-aria]').forEach(n => n.setAttribute('aria-label', t(n.dataset.i18nAria)));
    document.querySelectorAll('[data-i18n-ph]').forEach(n => n.setAttribute('placeholder', t(n.dataset.i18nPh)));
    const b = $('#langBtn'); b.textContent = t('lang_btn'); b.setAttribute('aria-label', t('lang_aria')); b.title = t('lang_aria');
    const m = document.querySelector('meta[name="description"]'); if (m) m.content = t('meta_desc');
  }
  const $ = (s, r = document) => r.querySelector(s);

  /* ---------- utilitários ---------- */
  function el(tag, o = {}, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(o)) {
      if (v == null || v === false) continue;
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat()) {
      if (c == null || c === false) continue;
      n.append(c.nodeType ? c : document.createTextNode(String(c)));
    }
    return n;
  }
  const safeUrl = (u) => {
    if (!u) return '';
    const s = String(u).trim();
    return /^(https?:\/\/|mailto:|tel:|\.?\.?\/|[\w\-./%]+$)/i.test(s) ? s : '';
  };
  const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const hue = (name) => { let h = 0; for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
  const areaColor = (a) => `hsl(${hue(a)} 75% 62%)`;

  /* ---------- classificação automática por área ---------- */
  const REGRAS = [
    ['Redes & Infraestrutura', /fortinet|\bnse\b|firewall|ciberseguranca|cybersecurity|seguranca de redes|network security|redes de computadores|hardware/],
    ['Desenvolvimento Web', /\bhtml\b|\bcss\b|javascript|desenvolvimento web|web development|\bgithub\b|react|node\.?js/],
    ['SAP & ERP', /\bsap\b|\berp\b|s\/4|hana/],
    ['Governança de Dados', /governan|dados mestres|master data|qualidade de dados|data quality|rgpd|lgpd|dama/],
    ['Business Intelligence & Dashboards', /power ?bi|dashboard|tableau|looker|\bbi\b|visualiza|dax/],
    ['Bases de Dados & SQL', /\bsql\b|mysql|postgres|oracle|base de dados|database|\betl\b|data warehouse/],
    ['Controlo de Gestão & Finanças', /financ|controlo de gest|orcament|margem|\bmbm\b|cmv|contabil|kpi|custos|auditor/],
    ['Python & Análise de Dados', /python|pandas|jupyter|machine learning|estatistic|statistic|data science|\br\b/],
    ['Excel & Automação', /excel|vba|macro|power query|automa|google sheets|apps script/],
    ['Gestão & Liderança', /gestao de projec|lideranc|scrum|agile|pmp|comunicacao|negociacao|gestao de equipa/],
    ['Inglês & Línguas', /ingles|english|idioma|toefl|ielts|frances|russo/]
  ];
  function inferArea(item) {
    if (item.area && item.area.trim()) return item.area.trim();
    const texto = norm([item.titulo, item.descricao, item.emissor, (item.ferramentas || []).join(' ')].join(' '));
    for (const [nome, rx] of REGRAS) if (rx.test(texto)) return nome;
    return 'Outros';
  }
  const areaIcon = (a) => ((BASE.areas || {})[a] || {}).icone || '◆';

  const allProjects = () => (BASE.projectos || []).map((p, i) => ({ ...p, ...(isEn() ? (EN.projectos || [])[i] || {} : {}), _area: inferArea(p) }));
  const allCerts = () => (BASE.certificados || []).map(c => {
    const en = isEn() ? { titulo: (EN.certificados || {})[c.titulo], descricao: (EN.certDescricoes || {})[c.titulo] } : {};
    return { ...c, ...(en.titulo ? { titulo: en.titulo } : {}), ...(en.descricao ? { descricao: en.descricao } : {}), _area: inferArea(c) };
  });

  const sortProj = (a, b) => (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0) || (b.ano || 0) - (a.ano || 0);
  const sortCert = (a, b) => String(b.data || '').localeCompare(String(a.data || ''));
  const fmtData = (d) => {
    if (!d) return '';
    const m = String(d).match(/^(\d{4})(?:-(\d{2}))?/);
    if (!m) return d;
    const meses = t('meses');
    return m[2] ? `${meses[+m[2] - 1] || ''} ${m[1]}` : m[1];
  };

  /* ---------- tema ---------- */
  function initTema() {
    let t = null;
    try { t = localStorage.getItem(LS_TEMA); } catch {}
    if (!t) t = matchMedia('(prefers-color-scheme: light)').matches ? 'claro' : 'escuro';
    aplicarTema(t);
    $('#themeBtn').addEventListener('click', () => {
      const novo = document.documentElement.dataset.tema === 'claro' ? 'escuro' : 'claro';
      aplicarTema(novo);
      try { localStorage.setItem(LS_TEMA, novo); } catch {}
    });
  }
  function aplicarTema(t) {
    document.documentElement.dataset.tema = t;
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = t === 'claro' ? '#f6f8fc' : '#0b0f1a';
  }

  /* ---------- perfil / hero ---------- */
  function renderPerfil() {
    const p = perfilL();
    const nome = p.nome || '';
    const partes = nome.split(' ');
    const iniciais = ((partes[0] || '')[0] || '') + ((partes[partes.length - 1] || '')[0] || '');
    $('#brandMark').textContent = iniciais.toUpperCase();
    $('#brandName').textContent = [partes[0], partes[partes.length - 1]].filter(Boolean).join(' ');
    $('#heroLocal').textContent = `// ${p.localizacao || ''}`;
    const h1 = $('#heroNome');
    h1.textContent = '';
    if (partes.length > 2) {
      h1.append(partes.slice(0, -1).join(' ') + ' ', el('em', { text: partes[partes.length - 1] }));
    } else h1.textContent = nome;
    $('#heroTitulo').textContent = p.titulo || '';
    $('#heroResumo').textContent = p.resumo || '';
    document.title = `${nome} — ${p.titulo || t('port')}`;

    const cv = safeUrl(p.cv);
    const cvb = $('#cvBtn'); if (cv) { cvb.href = cv; cvb.hidden = false; } else cvb.hidden = true;

    const sobre = $('#sobreTexto'); sobre.textContent = '';
    (p.sobre || []).forEach(t => sobre.append(el('p', { text: t })));

    const fl = $('#formacaoLista'); fl.textContent = '';
    (p.formacao || []).forEach(f => fl.append(el('li', {},
      el('h4', { text: f.curso }),
      el('div', { class: 'meta', text: [f.instituicao, f.periodo].filter(Boolean).join(' · ') }))));
    if (!(p.formacao || []).length) $('#formacaoCard').hidden = true;

    const sk = $('#skills'); sk.textContent = '';
    Object.entries(p.competencias || {}).forEach(([grupo, itens]) => {
      sk.append(el('div', { class: 'card skill-box reveal' },
        el('h3', { text: grupo }),
        el('div', { class: 'tags' }, itens.map(i => el('span', { class: 'tag', text: i })))));
    });

    const ex = $('#expLista'); ex.textContent = '';
    (p.experiencia || []).forEach(e => ex.append(el('li', { class: 'reveal' },
      el('h4', { text: `${e.cargo} · ${e.empresa}` }),
      el('div', { class: 'meta', text: e.periodo || '' }),
      (e.pontos || []).length ? el('ul', {}, e.pontos.map(x => el('li', { text: x }))) : null)));

    $('#contactoTexto').textContent = t('contacto_txt');
    const cl = $('#contactoLinks'); cl.textContent = '';
    const links = [
      ['✉ Email', p.email ? 'mailto:' + p.email : '', true],
      ['in LinkedIn', p.linkedin],
      ['⌥ GitHub', p.github],
      ['☎ WhatsApp', p.whatsapp ? 'https://wa.me/' + String(p.whatsapp).replace(/\D/g, '') : '']
    ];
    links.forEach(([txt, href, primary]) => {
      const u = safeUrl(href);
      if (u) cl.append(el('a', { class: 'btn' + (primary ? ' primary' : ''), href: u, target: '_blank', rel: 'noopener noreferrer', text: txt }));
    });
    if (!cl.children.length) cl.append(el('p', { class: 'sec-sub', text: t('breve') }));
    $('#footerTxt').textContent = `© ${new Date().getFullYear()} ${nome}. ${t('direitos')}`;
  }

  /* ---------- estatísticas (automáticas) ---------- */
  function renderStats() {
    const P = allProjects(), C = allCerts();
    const areas = new Set([...P.map(x => x._area), ...C.map(x => x._area)]);
    const horas = C.reduce((s, c) => s + (Number(c.horas) || 0), 0);
    const itens = [[P.length, t('s_proj')], [C.length, t('s_cert')], [areas.size, t('s_areas')], [horas, t('s_horas')]];
    const ul = $('#stats'); ul.textContent = '';
    itens.forEach(([n, t]) => {
      const s = el('strong', { 'data-n': n, text: '0' });
      ul.append(el('li', {}, s, el('span', { text: t })));
      let i = 0; const passos = 28;
      const tick = () => { i++; s.textContent = Math.round(n * Math.min(i / passos, 1)); if (i < passos) requestAnimationFrame(tick); };
      n ? requestAnimationFrame(tick) : (s.textContent = '0');
    });
  }

  /* ---------- chips de filtro ---------- */
  function buildChips(container, lista, seleccionada, onSelect) {
    container.textContent = '';
    const contagem = {};
    lista.forEach(i => contagem[i._area] = (contagem[i._area] || 0) + 1);
    const opcoes = [['Todos', lista.length], ...Object.entries(contagem).sort((a, b) => b[1] - a[1])];
    opcoes.forEach(([nome, n]) => {
      const sel = (nome === 'Todos' && !seleccionada) || nome === seleccionada;
      container.append(el('button', {
        class: 'chip', role: 'tab', 'aria-selected': String(sel), type: 'button',
        onclick: () => onSelect(nome === 'Todos' ? '' : nome)
      }, nome === 'Todos' ? t('todos') : `${areaIcon(nome)} ${areaLabel(nome)}`, el('small', { text: n })));
    });
  }

  /* ---------- projectos ---------- */
  let fProj = '', qProj = '';
  function renderProjectos() {
    const todos = allProjects().sort(sortProj);
    buildChips($('#projChips'), todos, fProj, (a) => { fProj = a; renderProjectos(); });
    const q = norm(qProj);
    const lista = todos.filter(p => (!fProj || p._area === fProj) &&
      (!q || norm([p.titulo, p.descricao, p._area, (p.ferramentas || []).join(' ')].join(' ')).includes(q)));
    const g = $('#projGrid'); g.textContent = '';
    lista.forEach(p => {
      const h = hue(p._area);
      const img = safeUrl(p.imagem);
      const card = el('button', { class: 'pcard', type: 'button', style: `--hue:hsl(${h} 75% 62%)`, onclick: () => abrirProjecto(p) },
        el('div', { class: 'pthumb' },
          img ? el('img', { src: img, alt: '', loading: 'lazy', onerror: (e) => e.target.remove() }) : null,
          el('span', { 'aria-hidden': 'true', text: areaIcon(p._area) }),
          el('span', { class: 'pbadge', text: areaLabel(p._area) }),
          p.destaque ? el('span', { class: 'pstar', text: t('destaque') }) : null),
        el('div', { class: 'pbody' },
          el('h3', { text: p.titulo }),
          el('p', { text: p.descricao || '' }),
          el('div', { class: 'tags' }, (p.ferramentas || []).slice(0, 4).map(t => el('span', { class: 'tag', text: t }))),
          el('div', { class: 'pfoot' }, el('span', { text: p.ano || '' }), el('span', { class: 'more', text: t('detalhes') }))));
      g.append(card);
    });
    $('#projEmpty').hidden = lista.length > 0;
    observarReveal();
  }
  function abrirProjecto(p) {
    const body = $('#modalBody'); body.textContent = '';
    const img = safeUrl(p.imagem), link = safeUrl(p.link);
    body.append(
      img ? el('img', { class: 'mimg', src: img, alt: p.titulo, onerror: (e) => e.target.remove() }) : null,
      el('span', { class: 'tag', text: `${areaIcon(p._area)} ${areaLabel(p._area)}${p.ano ? ' · ' + p.ano : ''}` }),
      el('h3', { id: 'mTitulo', text: p.titulo }),
      el('p', { text: p.descricao || '' }),
      p.resultado ? [el('h5', { text: t('resultado') }), el('p', { text: p.resultado })] : null,
      (p.ferramentas || []).length ? [el('h5', { text: t('ferramentas') }), el('div', { class: 'tags' }, p.ferramentas.map(t => el('span', { class: 'tag', text: t })))] : null,
      link ? el('p', { style: 'margin-top:22px' }, el('a', { class: 'btn primary', href: link, target: '_blank', rel: 'noopener noreferrer', text: t('abrir') })) : null);
    const m = $('#modal');
    if (m.showModal) m.showModal(); else m.setAttribute('open', '');
  }

  /* ---------- certificados ---------- */
  let fCert = '';
  function renderCertificados() {
    const todos = allCerts().sort(sortCert);
    buildChips($('#certChips'), todos, fCert, (a) => { fCert = a; renderCertificados(); });
    const lista = todos.filter(c => !fCert || c._area === fCert);
    const root = $('#certGroups'); root.textContent = '';
    const grupos = {};
    lista.forEach(c => (grupos[c._area] = grupos[c._area] || []).push(c));
    Object.entries(grupos).sort((a, b) => b[1].length - a[1].length).forEach(([area, itens]) => {
      const horas = itens.reduce((s, c) => s + (Number(c.horas) || 0), 0);
      root.append(el('div', { class: 'cgroup reveal', style: `--hue:${areaColor(area)}` },
        el('div', { class: 'cgroup-h' },
          el('span', { class: 'cgroup-dot' }),
          el('h3', { text: `${areaIcon(area)} ${areaLabel(area)}` }),
          el('span', { class: 'meta', text: `${itens.length} ${itens.length > 1 ? t('cert_n') : t('cert_1')}${horas ? ' · ' + horas + 'h' : ''}` })),
        el('div', { class: 'ccards' }, itens.map(c => {
          const img = safeUrl(c.imagem), href = safeUrl(c.link) || safeUrl(c.ficheiro);
          if (img) return el('a', { class: 'ccard ccard-img', href: img, target: '_blank', rel: 'noopener', title: `${c.titulo} — ${c.emissor || ''}`, 'aria-label': `${t('ver_cert')}: ${c.titulo}` },
            el('img', { class: 'cthumb', src: img, alt: `${t('cert_1')}: ${c.titulo} (${c.emissor || ''})`, loading: 'lazy', onerror: (e) => e.target.closest('a').remove() }));
          return el('div', { class: 'ccard' },
            img ? el('img', { class: 'cthumb', src: img, alt: c.titulo, loading: 'lazy', onerror: (e) => e.target.remove() })
                : el('div', { class: 'ccover', 'aria-hidden': 'true' },
                    el('span', { class: 'ccover-ic', text: areaIcon(area) }),
                    el('span', { class: 'ccover-k', text: t('cert_k') }),
                    el('span', { class: 'ccover-i', text: c.emissor || '' }),
                    c.horas ? el('span', { class: 'ccover-h', text: c.horas + 'h' }) : null),
            el('h4', { text: c.titulo }),
            el('div', { class: 'iss', text: c.emissor || '' }),
            el('div', { class: 'meta', text: [fmtData(c.data), c.horas ? c.horas + 'h' : ''].filter(Boolean).join(' · ') }),
            c.descricao ? el('p', { class: 'cdesc', text: c.descricao }) : null,
            (c.ferramentas || []).length ? el('div', { class: 'tags' }, c.ferramentas.map(t => el('span', { class: 'tag', text: t }))) : null,
            href ? el('a', { class: 'btn sm', href, target: '_blank', rel: 'noopener noreferrer', text: t('ver_cert_l') }) : null);
        }))));
    });
    $('#certEmpty').hidden = lista.length > 0;
    observarReveal();
  }


  /* ---------- conquistas (carrossel) ---------- */
  function renderConquistas() {
    const lista = conquistasL();
    const sec = $('#conquistas');
    if (!lista.length) { sec.hidden = true; return; }
    sec.hidden = false;
    const card = (c, clone) => {
      const img = safeUrl(c.imagem);
      return el('li', { class: 'conq', ...(clone ? { 'aria-hidden': 'true' } : {}) },
        el('div', { class: 'conq-badge' },
          img ? el('img', { src: img, alt: clone ? '' : (c.titulo || ''), loading: 'lazy', width: 72, height: 72, onerror: (e) => { e.target.replaceWith(document.createTextNode(c.icone || '🏅')); } })
              : el('span', { 'aria-hidden': 'true', text: c.icone || '🏅' })),
        el('div', { class: 'conq-txt' },
          el('strong', { text: c.titulo || '' }),
          el('span', { text: [c.emissor, fmtData(c.data)].filter(Boolean).join(' · ') }),
          c.descricao ? el('small', { text: c.descricao }) : null));
    };
    const track = $('#conqTrack'); track.textContent = '';
    // repete a lista até encher a largura; 2 grupos iguais permitem o ciclo contínuo
    const reps = Math.max(1, Math.ceil(8 / lista.length));
    const grupo = (clone) => { const f = document.createDocumentFragment(); for (let r = 0; r < reps; r++) lista.forEach(c => f.append(card(c, clone || r > 0))); return f; };
    track.append(grupo(false), grupo(true));
    track.style.setProperty('--dur', Math.max(24, lista.length * reps * 6) + 's');
    if (!conqIniciado) { conqIniciado = true; if (matchMedia('(prefers-reduced-motion: reduce)').matches) pausaConq(true); }
    pausaConq($('#conqView').classList.contains('paused'));
  }
  let conqIniciado = false;
  function pausaConq(p) {
    const btn = $('#conqToggle'), vp = $('#conqView');
    vp.classList.toggle('paused', p); btn.setAttribute('aria-pressed', String(p)); btn.textContent = p ? t('retomar') : t('pausar');
  }

  /* ---------- reveal / nav ---------- */
  let io;
  function observarReveal() {
    if (!('IntersectionObserver' in window)) { document.querySelectorAll('.reveal').forEach(e => e.classList.add('in')); return; }
    io = io || new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .08 });
    document.querySelectorAll('.reveal:not(.in)').forEach(e => io.observe(e));
  }
  function initNav() {
    const tb = $('#topbar'), nav = $('#nav'), btn = $('#menuBtn');
    addEventListener('scroll', () => tb.classList.toggle('scrolled', scrollY > 10), { passive: true });
    btn.addEventListener('click', () => { const o = nav.classList.toggle('open'); btn.setAttribute('aria-expanded', o); });
    nav.addEventListener('click', e => { if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); } });
    const links = [...nav.querySelectorAll('a')];
    const secs = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
    if ('IntersectionObserver' in window) {
      const o = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
      }), { rootMargin: '-45% 0px -50% 0px' });
      secs.forEach(s => o.observe(s));
    }
    $('#conqToggle').addEventListener('click', () => pausaConq(!$('#conqView').classList.contains('paused')));
    $('#langBtn').addEventListener('click', () => {
      lang = isEn() ? 'pt' : 'en';
      try { localStorage.setItem(LS_LANG, lang); } catch {}
      aplicarIdioma(); renderPerfil(); refresh();
      if ($('#modal').open) $('#modal').close();
    });
    $('#modalX').addEventListener('click', () => $('#modal').close());
    $('#modal').addEventListener('click', (e) => { if (e.target === $('#modal')) $('#modal').close(); });
    $('#projSearch').addEventListener('input', (e) => { qProj = e.target.value; renderProjectos(); });
  }

  /* ---------- arranque ---------- */
  function refresh() { renderStats(); renderProjectos(); renderCertificados(); renderConquistas(); }
  function init() {
    initTema(); aplicarIdioma(); renderPerfil(); initNav(); refresh(); observarReveal();
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
