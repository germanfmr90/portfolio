/* ==========================================================================
   script.js — renders the site from data.js, runs the interactive terminal,
   the image viewer and the EN / ES switch. No external libraries.
   ========================================================================== */
(() => {
  'use strict';

  const D = window.PORTFOLIO;
  if (!D) return;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  let lang = 'en';

  /* ------------------------------------------------------------ helpers */
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } }
  };

  // { en, es } -> current language (anything else is returned as is)
  const tr = (v) => (v && typeof v === 'object' && !Array.isArray(v) && 'en' in v) ? (v[lang] ?? v.en) : v;

  const ui = (key, vars) => {
    let s = (D.ui[lang] && D.ui[lang][key]) ?? D.ui.en[key] ?? key;
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
    return s;
  };

  const years = () => new Date().getFullYear() - D.profile.startYear;
  const fill = (v) => String(tr(v)).replaceAll('{years}', years());
  const safeUrl = (u) => typeof u === 'string' && /^(https?:\/\/|mailto:|(?![a-z]+:)[\w./%-]+$)/i.test(u) ? u : null;

  // tiny DOM builder (uses textContent only, never innerHTML)
  const h = (tag, props = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else el.setAttribute(k, v);
    }
    for (const kid of kids.flat()) {
      if (kid == null || kid === false) continue;
      el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    }
    return el;
  };
  const clear = (el) => { el.textContent = ''; return el; };
  const statusCount = (s) => D.projects.filter((p) => p.status === s).length;
  const doneProjects = () => D.projects.filter((p) => p.status === 'done');

  /* ------------------------------------------------------------- images */
  // `base` may include an extension (used as is) or not (tries .webp .png .jpg .jpeg).
  // A missing image never shows as broken: `onFail` decides what to do.
  const EXTS = ['webp', 'png', 'jpg', 'jpeg'];
  function loadImage(base, alt, onFail) {
    const img = h('img', { alt: alt || '', decoding: 'async' });
    const list = /\.[a-z0-9]{3,4}$/i.test(base) ? [base] : EXTS.map((e) => `${base}.${e}`);
    let i = 0;
    img.addEventListener('error', () => {
      i += 1;
      if (i < list.length) img.src = list[i];
      else if (onFail) onFail(img);
    });
    img.src = list[0];
    return img;
  }

  const lb = $('#lightbox');
  function openLightbox(src, alt, caption) {
    $('#lb-img').src = src;
    $('#lb-img').alt = alt || '';
    $('#lb-cap').textContent = caption || '';
    $('#lb-close').setAttribute('aria-label', ui('lb.close'));
    if (typeof lb.showModal === 'function') { if (!lb.open) lb.showModal(); } else lb.setAttribute('open', '');
  }
  lb.addEventListener('click', (e) => {
    if (e.target === lb || e.target.closest('#lb-close')) { if (typeof lb.close === 'function') lb.close(); else lb.removeAttribute('open'); }
  });

  /* --------------------------------------------------- page rendering */
  function renderStatic() {
    document.documentElement.lang = lang;
    document.title = ui('meta.title');
    $('meta[name="description"]').setAttribute('content', ui('meta.desc'));
    $$('[data-i18n]').forEach((el) => { el.textContent = ui(el.dataset.i18n); });
    $$('[data-i18n-attr]').forEach((el) => {
      const [attr, key] = el.dataset.i18nAttr.split(':');
      el.setAttribute(attr, ui(key));
    });
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    $('#hero-name').textContent = D.profile.name;
    $('#hero-role').textContent = tr(D.profile.role);
    $('#hero-sub').textContent = tr(D.profile.heroSub);
    $('#year').textContent = new Date().getFullYear();
  }

  function renderStatus() {
    const latest = doneProjects()[0];
    const row = (l, v) => h('div', { class: 'row' }, h('span', { class: 'lbl', text: l }), h('span', { class: 'val', text: v }));
    clear($('#status-body')).append(
      h('span', { class: 'pill' }, h('span', { class: 'live-dot', 'aria-hidden': 'true' }), ui('status.open')),
      row(ui('status.target'), tr(D.profile.targetRole)),
      latest ? row(ui('status.latest'), tr(latest.title)) : null,
      row(ui('status.location'), D.profile.location),
      h('div', { class: 'row' }, h('span', { class: 'lbl', text: ui('status.time') }), h('span', { class: 'val mono', id: 'local-time' }))
    );
    tick();
  }

  function tick() {
    const el = $('#local-time');
    if (!el) return;
    try {
      el.textContent = new Intl.DateTimeFormat(lang === 'es' ? 'es-CO' : 'en-US', {
        hour: '2-digit', minute: '2-digit', hour12: lang !== 'es', timeZone: D.profile.timeZone
      }).format(new Date()) + ' · UTC−5';
    } catch { el.textContent = ''; }
  }

  function renderKpis() {
    const kpi = (num, label, sub) => h('div', { class: 'kpi' },
      h('div', { class: 'num', text: num }), h('div', { class: 'lbl', text: label }), sub ? h('div', { class: 'sub', text: sub }) : null);
    const planned = statusCount('planned') + statusCount('wip');
    clear($('#kpis')).append(
      kpi(`${years()}+`, ui('kpi.years')),
      kpi(String(D.certs.length), ui('kpi.certs')),
      kpi(String(doneProjects().length), ui('kpi.projects'), planned ? ui('kpi.projectsSub', { planned }) : null),
      kpi(String(D.languages.length), ui('kpi.langs'), D.languages.map((l) => l.code).join(' · '))
    );
  }

  /* ---- projects */
  function shotFigure(im) {
    const fig = h('figure', { class: 'shot' });
    const caption = tr(im.caption) || '';
    const alt = tr(im.alt) || caption;
    const btn = h('button', { class: 'shot-btn', type: 'button', 'aria-label': `${ui('lb.open')}: ${caption}` });
    const img = loadImage(im.src, alt, () => fig.remove());
    btn.append(img);
    btn.addEventListener('click', () => openLightbox(img.currentSrc || img.src, alt, caption));
    fig.append(btn, caption ? h('figcaption', { text: caption }) : null);
    return fig;
  }

  function findingsTable(p) {
    const head = ['attack', 'saw', 'rule', 'result'].map((k) => h('th', { scope: 'col', text: ui(`projects.th.${k}`) }));
    const rows = p.findings.map((f) => h('tr', {},
      h('td', { text: tr(f.attack) }),
      h('td', { 'data-label': ui('projects.th.saw'), text: tr(f.saw) }),
      h('td', { 'data-label': ui('projects.th.rule') },
        h('span', { class: 'rule', text: f.rule || '—' }),
        f.level ? h('span', { class: 'lvl', text: `${ui('projects.level')} ${f.level}` }) : null,
        f.mitre ? h('span', { class: 'tag mitre', text: tr(f.mitre) }) : null),
      h('td', { 'data-label': ui('projects.th.result') }, h('span', { class: `res ${f.result}`, text: ui(`res.${f.result}`) }))));
    return h('div', { class: 'f-table' },
      h('h4', { text: ui('projects.findings') }),
      h('table', { class: 'ftable' }, h('thead', {}, h('tr', {}, head)), h('tbody', {}, rows)));
  }

  function featureCard(p) {
    const links = Object.entries(p.links || {}).filter(([, u]) => safeUrl(u));
    const left = h('div', { class: 'fl' },
      h('div', { class: 'f-top' }, h('span', { class: `badge ${p.status}`, text: ui(`status.${p.status}`) }),
        p.date ? h('span', { class: 'muted mono small', text: tr(p.date) }) : null),
      h('h3', { text: tr(p.title) }),
      h('p', { class: 'f-sum', text: tr(p.summary) }),
      p.highlight ? h('div', { class: 'callout' }, h('b', { text: ui('projects.key') }), tr(p.highlight)) : null,
      p.gaps ? h('div', { class: 'callout warn' }, tr(p.gaps)) : null,
      h('div', { class: 'tags' }, (p.tech || []).map((t) => h('span', { class: 'tag', text: t }))),
      links.length ? h('div', { class: 'links' }, links.map(([k, u]) =>
        h('a', { class: 'btn small', href: safeUrl(u), target: '_blank', rel: 'noopener noreferrer', text: ui(`links.${k}`) }))) : null);
    const right = (p.images && p.images.length)
      ? h('div', { class: 'fr' }, h('div', { class: 'gallery', role: 'group', 'aria-label': ui('projects.gallery') }, p.images.map(shotFigure)))
      : null;
    return h('article', { class: 'feature reveal' }, left, right, p.findings && p.findings.length ? findingsTable(p) : null);
  }

  function slimCard(p) {
    return h('article', { class: 'slim' },
      h('span', { class: `badge ${p.status}`, text: ui(`status.${p.status}`) }),
      h('h3', { text: tr(p.title) }),
      h('p', { text: tr(p.summary) }));
  }

  function renderProjects() {
    const done = doneProjects();
    const rest = D.projects.filter((p) => p.status !== 'done');
    clear($('#project-features')).append(...done.map(featureCard));
    clear($('#project-next')).append(...(rest.length ? [h('h3', { class: 'next-h', text: ui('projects.next') }), ...rest.map(slimCard)] : []));
  }

  /* ---- certifications */
  function certCard(c) {
    const thumb = h('button', { class: 'cert-thumb', type: 'button', 'aria-label': `${ui('certs.view')}: ${c.name}` });
    const alt = `${c.name} — ${c.issuer}`;
    const img = loadImage(c.image, alt, () => {
      thumb.classList.add('fallback');
      thumb.disabled = true;
      thumb.setAttribute('aria-label', c.name);
      clear(thumb).append(h('span', { class: 'seal', 'aria-hidden': 'true', text: '✓' }), h('span', { class: 'seal-name', text: c.issuer }));
    });
    thumb.append(img);
    thumb.addEventListener('click', () => openLightbox(img.currentSrc || img.src, alt, `${c.name} · ${tr(c.date)}`));
    return h('article', { class: 'cert reveal' },
      thumb,
      h('div', {}, h('h3', { text: c.name }), h('div', { class: 'meta mono', text: `${c.issuer} · ${tr(c.date)}` })),
      h('p', { text: tr(c.plain) }),
      safeUrl(c.verify) ? h('div', { class: 'links' }, h('a', { class: 'btn small', href: c.verify, target: '_blank', rel: 'noopener noreferrer', text: ui('certs.verify') })) : null);
  }

  function renderCerts() { clear($('#cert-grid')).append(...D.certs.map(certCard)); }

  /* ---- experience */
  function renderExperience() {
    const x = D.experience;
    clear($('#xp')).append(
      h('div', { class: 'xp-years' },
        h('div', { class: 'num' }, `${years()}+`, h('small', { text: ui('experience.years') })),
        h('div', { class: 'lbl', text: ui('experience.numLabel') }),
        h('div', { class: 'per', text: `${tr(x.label)} · ${tr(x.period)}` }),
        x.education ? h('div', { class: 'edu', text: `${ui('experience.edu')}: ${tr(x.education)}` }) : null),
      h('div', { class: 'xp-list' },
        h('div', { class: 'xp-h', text: ui('experience.matters') }),
        x.transfers.map((t) => h('div', { class: 'tx' },
          h('div', { class: 'from', text: tr(t.from) }),
          h('div', { class: 'arrow', 'aria-hidden': 'true', text: '↓' }),
          h('div', { class: 'to', text: tr(t.to) })))));
  }

  function renderContact() {
    const c = D.profile.contact || {};
    const items = [];
    if (c.email) items.push(h('a', { class: 'btn primary', href: `mailto:${c.email}`, text: `${ui('contact.email')} · ${c.email}` }));
    if (safeUrl(c.linkedin)) items.push(h('a', { class: 'btn', href: c.linkedin, target: '_blank', rel: 'noopener noreferrer', text: ui('contact.linkedin') }));
    if (safeUrl(c.github)) items.push(h('a', { class: 'btn', href: c.github, target: '_blank', rel: 'noopener noreferrer', text: ui('contact.github') }));
    if (safeUrl(c.cv)) items.push(h('a', { class: 'btn', href: c.cv, target: '_blank', rel: 'noopener noreferrer', text: ui('contact.cv') }));
    clear($('#contact-links')).append(...(items.length ? items : [h('p', { class: 'soon', text: ui('contact.soon') })]));
  }

  function renderChips() {
    const other = lang === 'en' ? 'lang es' : 'lang en';
    const first = doneProjects()[0];
    const cmds = ['help', 'whoami', 'cat experience.txt', 'cat certs.txt', 'ls projects/',
      first ? `cat projects/${first.id}.txt` : null, 'cat contact.txt', other].filter(Boolean);
    clear($('#quick-cmds')).append(...cmds.map((c) =>
      h('button', { class: 'chip', type: 'button', 'data-cmd': c, text: c })));
  }

  function renderAll() {
    renderStatic();
    renderStatus();
    renderKpis();
    renderProjects();
    renderCerts();
    renderExperience();
    renderContact();
    renderFormState();
    renderChips();
    observeReveals();
  }

  /* ------------------------------------------------------- terminal data */
  const PS1_USER = `${D.profile.handle}@portfolio`;
  const BOOT_CMDS = ['whoami', 'cat experience.txt', 'cat projects.txt'];

  const L = (text, cls = '') => ({ text, cls });
  const BL = () => L('');
  const C = (text) => L(`# ${text}`, 'cmt');
  const KV = (k, v, colon = true) => ({ k, v, colon });
  const statusLabel = (s) => ui(`status.${s}`);
  const pad = (s, n) => String(s).padEnd(n, ' ');
  const dots = (n) => '●'.repeat(n) + '○'.repeat(5 - n);

  const FILES = {
    'about.txt': () => [L(fill(D.about.summary))],
    'experience.txt': () => {
      const x = D.experience;
      return [
        L(`▸ ${tr(x.label)}`, 'hl'),
        L(`${tr(x.period)} · ${years()}+ ${ui('experience.years')}`, 'dim'),
        ...x.transfers.map((t) => L(`• ${tr(t.from)} → ${tr(t.to)}`, 'bul'))
      ];
    },
    'certs.txt': () => D.certs.flatMap((c) => [
      L(`✔ ${c.name}`, 'hl'),
      L(`${c.issuer} · ${tr(c.date)}`, 'dim'),
      C(tr(c.plain)),
      BL()
    ]),
    'languages.txt': () => D.languages.map((l) => L(`${pad(tr(l.name), 10)} ${dots(l.level)}  ${tr(l.label)}`)),
    'projects.txt': () => D.projects.flatMap((p) => [
      L(`[${statusLabel(p.status)}] ${tr(p.title)}`, 'hl'),
      C(tr(p.summary)),
      BL()
    ]),
    'contact.txt': () => {
      const c = D.profile.contact || {};
      const out = [];
      if (c.email) out.push({ label: ui('contact.email'), text: c.email, href: `mailto:${c.email}` });
      if (safeUrl(c.linkedin)) out.push({ label: ui('contact.linkedin'), text: c.linkedin, href: c.linkedin });
      if (safeUrl(c.github)) out.push({ label: ui('contact.github'), text: c.github, href: c.github });
      return out.length ? out : [L(ui('contact.soon'), 'dim')];
    }
  };

  const FILE_ALIASES = {
    'project.txt': 'projects.txt', 'proyect.txt': 'projects.txt', 'proyectos.txt': 'projects.txt',
    'experiencia.txt': 'experience.txt', 'sobre-mi.txt': 'about.txt',
    'certificaciones.txt': 'certs.txt', 'certifications.txt': 'certs.txt',
    'idiomas.txt': 'languages.txt', 'contacto.txt': 'contact.txt'
  };

  const CMDS = ['help', 'whoami', 'ls', 'cat', 'lang', 'clear', 'uptime', 'pwd', 'sudo', 'exit'];
  const normPath = (a) => (a || '').trim().toLowerCase().replace(/^(\.\/|~\/)/, '');
  const allPaths = () => [...Object.keys(FILES), 'projects/', ...D.projects.map((p) => `projects/${p.id}.txt`)];

  function projectDetail(p) {
    const out = [L(tr(p.title), 'hl'), KV(ui('term.status'), statusLabel(p.status)), BL(), L(tr(p.summary))];
    if (p.highlight) out.push(BL(), C(tr(p.highlight)));
    if (p.findings && p.findings.length) {
      out.push(BL(), L(`${ui('projects.findings')}:`, 'dim'));
      p.findings.forEach((f) => {
        const rl = f.rule && f.rule !== '—' ? ` [${ui('term.rule')} ${f.rule}${f.level ? ` · ${ui('term.level')} ${f.level}` : ''}]` : '';
        out.push(L(`• ${tr(f.attack)}: ${ui(`res.${f.result}`)}${rl}`, 'bul'));
      });
    }
    if (p.gaps) out.push(BL(), L(tr(p.gaps), 'err'));
    if (p.tech && p.tech.length) out.push(BL(), KV(ui('term.stack'), p.tech.join(', ')));
    Object.entries(p.links || {}).forEach(([k, u]) => {
      if (safeUrl(u)) out.push({ label: ui(`links.${k}`), text: u, href: safeUrl(u) });
    });
    return out;
  }

  function catLines(arg) {
    if (!arg) return [L(`cat: ${ui('term.missing')}`, 'err')];
    let name = normPath(arg);
    if (FILE_ALIASES[name]) name = FILE_ALIASES[name];
    if (FILES[name]) return FILES[name]();
    const m = name.match(/^projects\/(.+?)(?:\.txt)?$/);
    if (m) {
      const p = D.projects.find((x) => x.id === m[1]);
      if (p) return projectDetail(p);
    }
    if (name === 'projects' || name === 'projects/') return [L(`cat: ${arg}: ${ui('term.isdir')}`, 'err')];
    return [L(`cat: ${arg}: ${ui('term.nofile')}`, 'err')];
  }

  function lsLines(arg) {
    const a = normPath(arg).replace(/\/$/, '');
    if (!a || a === '.' || a === '~') return [L([...Object.keys(FILES), 'projects/'].join('   '))];
    if (a === 'projects') {
      const w = Math.max(...D.projects.map((p) => p.id.length)) + 6;
      return D.projects.map((p) => L(`${pad(`${p.id}.txt`, w)}[${statusLabel(p.status)}]`));
    }
    return [L(`ls: ${arg}: ${ui('term.nofile')}`, 'err')];
  }

  function helpLines() {
    const row = (c, d) => KV(pad(c, 14), d, false);
    return [
      L(`${ui('help.title')}:`, 'hl'),
      row('whoami', ui('help.whoami')),
      row('ls', ui('help.ls')),
      row('cat <file>', ui('help.cat')),
      row('lang es|en', ui('help.lang')),
      row('uptime', ui('help.uptime')),
      row('clear', ui('help.clear')),
      BL(),
      C(ui('help.tip'))
    ];
  }

  function whoamiLines() {
    return [
      L(D.profile.name, 'hl'),
      KV(ui('term.role'), tr(D.profile.role)),
      KV(ui('term.location'), D.profile.location),
      KV(ui('term.langs'), D.languages.map((l) => l.code).join(' · ')),
      KV(ui('term.status'), ui('status.open')),
      BL(),
      C(tr(D.profile.tagline))
    ];
  }

  // returns an array of lines, or a control object { clear } / { lang }
  function run(raw) {
    const input = raw.trim();
    if (!input) return [];
    const [cmd, ...args] = input.split(/\s+/);
    const arg = args.join(' ');
    switch (cmd.toLowerCase()) {
      case 'help': case 'ayuda': case '?': return helpLines();
      case 'whoami': return whoamiLines();
      case 'ls': case 'dir': return lsLines(arg);
      case 'cat': case 'less': case 'more': return catLines(arg);
      case 'pwd': return [L(`/home/${D.profile.handle}`)];
      case 'clear': case 'cls': return { clear: true };
      case 'uptime': return [L(ui('term.uptime', { year: D.profile.startYear, years: years() }), 'ok')];
      case 'lang': case 'idioma': {
        const v = (args[0] || '').toLowerCase();
        if (v !== 'en' && v !== 'es') return [L(ui('lang.usage'), 'err')];
        if (v === lang) return [L(ui('lang.same'), 'dim')];
        return { lang: v };
      }
      case 'sudo': {
        if (/^hire\b/i.test(arg)) {
          const email = D.profile.contact && D.profile.contact.email;
          return [L(ui('term.sudoPw'), 'dim'), L(ui('term.sudoOk'), 'ok'),
            email ? { label: ui('contact.email'), text: email, href: `mailto:${email}` } : L(ui('term.sudoGo'), 'dim')];
        }
        return [L(ui('term.sudoNo'), 'err')];
      }
      case 'rm': return [L(ui('term.rm1'), 'err'), L(ui('term.rm2'), 'dim')];
      case 'exit': case 'logout': return [L(ui('term.exit'), 'dim')];
      default: return [L(`bash: ${cmd}: ${ui('term.notfound')}`, 'err')];
    }
  }

  /* ------------------------------------------------- terminal mechanics */
  const termEl = $('#term');
  const outEl = $('#term-out');
  const form = $('#term-form');
  const input = $('#term-input');

  let runId = 0;        // bumping this cancels any animation in progress
  let skip = false;     // fast-forward animation
  let booting = false;
  const hist = [];
  let hi = 0;

  const sleep = (ms) => (skip || REDUCED) ? Promise.resolve() : new Promise((r) => setTimeout(r, ms));
  const scrollDown = () => { outEl.scrollTop = outEl.scrollHeight; };

  function lineEl(item) {
    const el = h('div', { class: 'ln' + (item.cls ? ` ${item.cls}` : '') });
    if (item.k !== undefined) {
      el.append(h('span', { class: 'k', text: item.colon === false ? item.k : `${item.k}:` }), ' ', h('span', { class: 'v', text: item.v }));
    } else if (item.href) {
      const ext = !item.href.startsWith('mailto:');
      el.append(h('span', { class: 'k', text: `${item.label}:` }), ' ',
        h('a', { href: item.href, target: ext ? '_blank' : null, rel: ext ? 'noopener noreferrer' : null, text: item.text }));
    } else {
      el.textContent = item.text ?? '';
    }
    return el;
  }
  const addLine = (item) => { outEl.append(lineEl(item)); scrollDown(); };

  function promptLine() {
    const cmdEl = h('span', { class: 'cmd' });
    outEl.append(h('div', { class: 'ln' },
      h('span', { class: 'ps1', text: PS1_USER }), h('span', { class: 'sep', text: ':' }),
      h('span', { class: 'path', text: '~' }), h('span', { class: 'sep', text: '$ ' }), cmdEl));
    scrollDown();
    return cmdEl;
  }

  async function printLines(lines, id) {
    for (const it of lines) {
      if (id !== runId) return false;
      addLine(it);
      await sleep(it.text === '' ? 0 : 14);
    }
    return id === runId;
  }

  async function execute(cmd, id) {
    const res = run(cmd);
    if (res && res.clear) { clear(outEl); return; }
    if (res && res.lang) { setLang(res.lang); return; }
    await printLines(res || [], id);
  }

  async function typeAndRun(cmd, id) {
    const cmdEl = promptLine();
    for (const ch of cmd) {
      if (id !== runId) return false;
      cmdEl.textContent += ch;
      await sleep(24 + Math.random() * 28);
    }
    await sleep(160);
    if (id !== runId) return false;
    await execute(cmd, id);
    return id === runId;
  }

  async function boot({ instant = false, note = null } = {}) {
    const id = ++runId;
    clear(outEl);
    skip = instant;
    booting = true;
    termEl.classList.add('booting');
    for (const c of BOOT_CMDS) {
      if (!(await typeAndRun(c, id))) return;
      await sleep(240);
    }
    if (id !== runId) return;
    booting = false;
    skip = false;
    termEl.classList.remove('booting');
    addLine(BL());
    addLine(C(ui('term.hint')));
    if (note) addLine(L(note, 'ok'));
  }

  function interrupt() {
    runId++;
    booting = false;
    skip = false;
    termEl.classList.remove('booting');
  }

  function complete() {
    const v = input.value;
    const parts = v.split(/\s+/);
    const last = parts[parts.length - 1].toLowerCase();
    const pool = parts.length <= 1 ? CMDS : allPaths();
    const m = pool.filter((x) => x.startsWith(last));
    if (m.length === 1) {
      parts[parts.length - 1] = m[0];
      input.value = parts.join(' ') + (parts.length <= 1 ? ' ' : '');
    } else if (m.length > 1) {
      promptLine().textContent = v;
      addLine(L(m.join('   ')));
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value;
    input.value = '';
    interrupt();
    const id = runId;
    promptLine().textContent = val;
    if (val.trim()) hist.push(val);
    hi = hist.length;
    execute(val, id);
  });

  input.addEventListener('keydown', (e) => {
    if (booting && e.key !== 'Enter') skip = true;
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (hist.length) { hi = Math.max(0, hi - 1); input.value = hist[hi]; }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      hi = Math.min(hist.length, hi + 1);
      input.value = hist[hi] ?? '';
    } else if (e.key === 'Tab') {
      e.preventDefault();
      complete();
    } else if (e.key.toLowerCase() === 'l' && e.ctrlKey) {
      e.preventDefault();
      clear(outEl);
    }
  });

  termEl.addEventListener('pointerdown', (e) => {
    if (booting) skip = true;
    if (!e.target.closest('button, a, input')) setTimeout(() => input.focus({ preventScroll: true }), 0);
  });

  $('#quick-cmds').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-cmd]');
    if (!b) return;
    interrupt();
    typeAndRun(b.dataset.cmd, runId);
  });

  /* ------------------------------------------------------------ language */
  function setLang(next) {
    if (next !== 'en' && next !== 'es') return;
    lang = next;
    store.set('lang', lang);
    renderAll();
    boot({ instant: true, note: ui('lang.changed') });
  }

  $$('.lang button').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.lang !== lang) setLang(b.dataset.lang);
  }));

  /* -------------------------------------------- nav highlight & reveal */
  let revObs = null;
  function observeReveals() {
    const items = $$('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('in')); return; }
    if (!revObs) {
      revObs = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); revObs.unobserve(en.target); } });
      }, { threshold: 0.05 });
    }
    items.forEach((el) => revObs.observe(el));
  }

  function setupNavObserver() {
    if (!('IntersectionObserver' in window)) return;
    const links = $$('.nav a');
    const navObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => {
          if (a.getAttribute('href') === `#${en.target.id}`) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main > section[id]').forEach((s) => navObs.observe(s));
  }

  /* -------------------------------------------------------- contact form */
  const cform = $('#cform');
  const cdone = $('#cf-done');
  const cstatus = $('#cf-status');
  const opened = Date.now();
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  let sent = null;                 // { name, email } once a message has really gone out

  function setFieldError(id, key) {
    const field = $(`#cf-${id}`);
    $(`#cf-${id}-err`).textContent = key ? ui(key) : '';
    if (key) field.setAttribute('aria-invalid', 'true'); else field.removeAttribute('aria-invalid');
  }

  // Shows the form, or the confirmation card after a successful send.
  function renderFormState() {
    cstatus.textContent = '';
    ['name', 'email', 'message'].forEach((f) => setFieldError(f, null));
    cform.hidden = !!sent;
    cdone.hidden = !sent;
    clear(cdone);
    if (!sent) return;
    cdone.append(
      h('div', { class: 'ok-ico', 'aria-hidden': 'true', text: '✓' }),
      h('h3', { text: ui('form.sent') }),
      h('p', { text: ui('form.sentSub', { name: sent.name, email: sent.email }) }),
      h('button', { class: 'btn small', type: 'button', id: 'cf-again', text: ui('form.another') }));
  }

  cdone.addEventListener('click', (e) => {
    if (!e.target.closest('#cf-again')) return;
    sent = null;
    renderFormState();
    $('#cf-name').focus();
  });

  cform.addEventListener('submit', async (e) => {
    e.preventDefault();
    const v = { name: $('#cf-name').value.trim(), email: $('#cf-email').value.trim(), message: $('#cf-message').value.trim() };
    const errs = {
      name: v.name.length < 2 ? 'form.err.name' : null,
      email: EMAIL_RE.test(v.email) ? null : 'form.err.email',
      message: v.message.length < 10 ? 'form.err.message' : null
    };
    Object.entries(errs).forEach(([f, k]) => setFieldError(f, k));
    const bad = Object.keys(errs).find((f) => errs[f]);
    if (bad) { $(`#cf-${bad}`).focus(); return; }

    cstatus.textContent = '';
    const btn = $('#cf-send');
    btn.disabled = true;
    btn.textContent = ui('form.sending');
    try {
      if (!cform.elements.website.value) {          // honeypot: bots fill it, people never see it
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 15000);
        let res;
        try {
          res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...v, lang, website: '', elapsed: Date.now() - opened }),
            signal: ctrl.signal
          });
        } finally { clearTimeout(timer); }
        const data = res.ok ? await res.json().catch(() => ({})) : {};
        if (!res.ok || !data.ok) throw new Error('send failed');
      }
      sent = { name: v.name, email: v.email };      // only reached when the server confirmed
      cform.reset();
      renderFormState();
    } catch {
      // Never claim success when nothing was sent: offer the email app instead.
      const to = D.profile.contact && D.profile.contact.email;
      cstatus.textContent = '';
      cstatus.append(h('span', { class: 'bad', text: ui('form.fail') }));
      if (to) {
        const subject = encodeURIComponent(`Portfolio contact — ${v.name}`);
        const body = encodeURIComponent(`${v.message}\n\n— ${v.name} (${v.email})`);
        cstatus.append(' ', h('a', { href: `mailto:${to}?subject=${subject}&body=${body}`, text: ui('form.mailto') }));
      }
    } finally {
      btn.disabled = false;
      btn.textContent = ui('form.send');
    }
  });

  /* ---------------------------------------------------------------- init */
  const saved = store.get('lang');
  lang = (saved === 'en' || saved === 'es') ? saved : ((navigator.language || 'en').toLowerCase().startsWith('es') ? 'es' : 'en');
  renderAll();
  setupNavObserver();
  setInterval(tick, 30000);
  boot();
})();
