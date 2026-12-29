import { site, shared, i18n, skillNames } from './content.mjs';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Rutas relativas para que el sitio funcione igual en GitHub Pages y en una vista previa.
const ext = (href, label, cls = '') => `<a class="${cls}" href="${esc(href)}" rel="noopener noreferrer">${label}</a>`;

const title = (x) => { const [a, b] = String(x).split('|'); return b ? `${esc(a)} <span class="tinta">${esc(b)}</span>` : esc(a); };
const plain = (x) => String(x).replace('|', ' ');

const icon = {
  gh: '<svg aria-hidden="true" viewBox="0 0 16 16" width="18" height="18"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>',
  in: '<svg aria-hidden="true" viewBox="0 0 16 16" width="18" height="18"><path fill="currentColor" d="M0 1.15C0 .52.52 0 1.18 0h13.64C15.48 0 16 .52 16 1.15v13.7c0 .63-.52 1.15-1.18 1.15H1.18C.52 16 0 15.48 0 14.85V1.15Zm4.94 12.24V6.17H2.54v7.22h2.4ZM3.74 5.18c.84 0 1.36-.55 1.36-1.25-.02-.71-.52-1.25-1.34-1.25-.82 0-1.36.54-1.36 1.25 0 .7.52 1.25 1.33 1.25h.01Zm4.91 8.21V9.36c0-.22.02-.43.08-.59.18-.43.57-.88 1.23-.88.87 0 1.22.66 1.22 1.63v3.87h2.4V9.25c0-2.22-1.19-3.25-2.77-3.25-1.27 0-1.84.7-2.16 1.19v.03h-.02l.02-.03V6.17h-2.4c.03.68 0 7.22 0 7.22h2.4Z"/></svg>',
  lock: '<svg aria-hidden="true" viewBox="0 0 16 16" width="15" height="15"><path fill="currentColor" d="M4 6V4.5a4 4 0 1 1 8 0V6h.5A1.5 1.5 0 0 1 14 7.5v6a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 13.5v-6A1.5 1.5 0 0 1 3.5 6H4Zm1.5 0h5V4.5a2.5 2.5 0 0 0-5 0V6Z"/></svg>',
};

function head(t, base, path) {
  const url = site.url + path;
  const alt = (l) => site.url + (l === 'es' ? '' : 'en/');
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: t.role,
    url: site.url,
    image: `${site.url}assets/img/santiago.webp`,
    sameAs: [site.github, site.linkedin],
    affiliation: { '@type': 'CollegeOrUniversity', name: 'Universidad del Cauca' },
    knowsLanguage: ['es', 'en'],
  };
  return `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self'; style-src 'self'; font-src 'self'; script-src 'none'; base-uri 'none'; form-action 'none'; upgrade-insecure-requests">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${esc(t.title)}</title>
<meta name="claude:search" content="Portafolio personal de un desarrollador con enfoque en seguridad. Muestra su perfil, un pipeline DevSecOps, proyectos con capturas, habilidades, experiencia y contacto. Fondo negro con lluvia de caracteres verdes al estilo Matrix, tarjetas de vidrio y títulos en degradado verde.">
<meta name="description" content="${esc(t.description)}">
<meta name="color-scheme" content="dark">
<meta name="theme-color" content="#020805">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="es" href="${alt('es')}">
<link rel="alternate" hreflang="en" href="${alt('en')}">
<link rel="alternate" hreflang="x-default" href="${alt('es')}">
<meta property="og:type" content="profile">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.url}assets/img/og.png">
<meta property="og:locale" content="${t.locale}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${base}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${base}assets/fonts/sora.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}assets/styles.css">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>`;
}

function header(t, base) {
  const otherHref = t.lang === 'es' ? `${base}en/` : base;
  return `<a class="skip" href="#contenido">${esc(t.skip)}</a>
<header class="top">
  <div class="bar">
    <a class="brand" href="#inicio"><span class="brand-mark" aria-hidden="true">&gt;_</span>Santiago Caicedo</a>
    <nav aria-label="${t.lang === 'es' ? 'Secciones' : 'Sections'}" class="scroll">
      ${t.nav.filter(([id]) => id !== 'contacto').map(([id, label]) => `<a href="#${id}">${esc(label)}</a>`).join('')}
      <a class="lang" href="${otherHref}" hreflang="${t.other}" lang="${t.other}" aria-label="${esc(t.otherLabel)}">${t.otherShort}</a>
    </nav>
    <a class="nav-cta" href="#contacto">${esc(t.nav.find(([id]) => id === 'contacto')[1])}</a>
  </div>
</header>`;
}

function hero(t, base) {
  return `<section class="hero band" id="inicio">
  <svg class="lineas" aria-hidden="true" viewBox="0 0 1440 900" preserveAspectRatio="none"><path d="M-40 620 C 320 470 560 760 900 600 S 1320 420 1480 520"/><path d="M-40 700 C 360 560 620 820 960 660 S 1340 500 1480 610"/><path d="M-40 780 C 300 680 700 880 1000 740 S 1360 600 1480 700"/></svg>
  <div class="wrap hero-texto">
    <img class="avatar entrada" src="${base}assets/img/santiago.webp" alt="${esc(t.photoAlt)}" width="400" height="400" fetchpriority="high">
    <p class="pildora entrada"><i aria-hidden="true"></i>${esc(t.pill)}</p>
    <h1 class="entrada"><span class="tinta">Santiago Caicedo</span></h1>
    <p class="role entrada">${esc(t.role)}</p>
    <p class="lead entrada">${esc(t.lead)}</p>
    <p class="intro entrada">${esc(t.intro)}</p>
    <div class="cta entrada">
      <a class="btn primary" href="#proyectos">${esc(t.ctaProjects)}</a>
      ${ext(site.github, `${icon.gh}<span>GitHub</span>`, 'btn')}
      ${ext(site.linkedin, `${icon.in}<span>LinkedIn</span>`, 'btn')}
    </div>
  </div>
  <ul class="wrap datos">
    ${t.facts.map(([n, l]) => `<li class="dato"><strong>${esc(n)}</strong><span>${esc(l)}</span></li>`).join('')}
  </ul>
</section>`;
}

const head2 = (h, lead) => `<div class="cabeza"><h2>${title(h)}</h2>${lead ? `<p>${esc(lead)}</p>` : ''}</div>`;

function security(t) {
  const { stages } = shared;
  return `<section class="band sec" id="seguridad">
  <div class="wrap">
    ${head2(t.secTitle, t.secLead)}
    <div class="sec-grid">
      <figure class="term" aria-label="${esc(t.termTitle)}">
        <div class="term-bar"><i></i><i></i><i></i><span>${esc(t.termTitle)}</span></div>
        <div class="term-body">
          <p class="cmd"><b>$</b> git push origin main</p>
          <ol class="jobs">
            ${stages.map(([tool, label]) => `<li><b>✓</b> ${esc(label[t.lang])} <span>${esc(tool)}</span></li>`).join('')}
          </ol>
        </div>
        <figcaption class="term-foot"><b>✓</b> ${esc(t.termPass)}</figcaption>
      </figure>
      <div class="figs">
        ${t.figures.map(([n, l]) => `<p><strong>${esc(n)}</strong><span>${esc(l)}</span></p>`).join('')}
      </div>
    </div>
    <div class="cols3">
      <article class="panel story">
        <h3>${esc(t.caseTitle)}</h3>
        <p>${esc(t.caseText)}</p>
      </article>
      <article class="panel">
        <h3>${esc(t.decisionsTitle)}</h3>
        <ul>${t.decisions.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
      </article>
      <article class="panel">
        <h3>${esc(t.offTitle)}</h3>
        <p>${esc(t.offText)}</p>
      </article>
    </div>
  </div>
</section>`;
}

function projectCard(p, t, base) {
  const c = p[t.lang];
  let visual = '';
  if (p.img) {
    visual = `<img src="${base}assets/img/${p.img}" alt="${esc(c.alt)}"${p.imgPos ? ` class="pos-${p.imgPos}"` : ''} width="1200" height="750" loading="lazy" decoding="async">`;
  } else if (p.kind === 'pipeline') {
    visual = `<div class="viz yaml" aria-hidden="true"><pre><code><span class="k">jobs:</span>
  <span class="k">secretos:</span>   gitleaks-action
  <span class="k">sast:</span>       semgrep <span class="c">p/default p/python p/secrets</span>
  <span class="k">sca:</span>        dependency-check <span class="c">--failOnCVSS 7</span>
  <span class="k">trivy:</span>      fs + image <span class="c">--exit-code 1</span>
  <span class="k">sbom:</span>       syft <span class="c">cyclonedx-json</span>
  <span class="k">dast:</span>       zap-api-scan <span class="c">openapi.json</span></code></pre></div>`;
  } else if (p.kind === 'arch') {
    visual = `<div class="viz arch" aria-hidden="true">${c.arch.map((n) => `<span>${esc(n)}</span>`).join('<i>↓</i>')}</div>`;
  }
  const links = [];
  if (p.demo) links.push(ext(p.demo, `${esc(t.demo)} ↗`, 'go'));
  if (p.site) links.push(ext(p.site, `${esc(t.visit)} ↗`, 'go'));
  if (p.code) links.push(ext(p.code, `${icon.gh}<span>${esc(t.code)}</span>`, 'go'));
  if (p.release) links.push(ext(`${p.code}/releases/latest`, `${esc(t.release)} ↗`, 'go'));
  if (c.doc) links.push(ext(c.doc[1], `${esc(c.doc[0])} ↗`, 'go'));
  if (p.private) links.push(`<span class="priv">${icon.lock}${esc(t.privateLabel)}</span>`);
  return `<article class="card${p.img || p.kind ? ' has-viz' : ''}" id="p-${p.id}">
  ${visual}
  <div class="card-body">
    <h3>${esc(p.name)}</h3>
    <p>${esc(c.what)}</p>
    <ul>${c.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    <p class="tags">${p.tags.map((x) => `<span>${esc(x)}</span>`).join('')}</p>
    <p class="links">${links.join('')}</p>
  </div>
</article>`;
}

function projects(t, base) {
  const { projects: list, others } = shared;
  return `<section class="band proj" id="proyectos">
  <div class="wrap">
    ${head2(t.projTitle, t.projLead)}
    <div class="grid">${list.map((p) => projectCard(p, t, base)).join('')}</div>
    <div class="more">
      <h3>${esc(t.othersLabel)}</h3>
      <ul>${others.map((o) => `<li>${ext(o.url, `<code>${esc(o.name)}</code>`)}<span>${esc(o[t.lang])}</span></li>`).join('')}</ul>
    </div>
  </div>
</section>`;
}

function skills(t) {
  const { skills: s } = shared;
  const names = skillNames[t.lang];
  const block = (rows) => `<dl>${rows.map(([k, es, en]) => `<dt>${esc(names[k])}</dt><dd>${esc(t.lang === 'es' ? es : en)}</dd>`).join('')}</dl>`;
  return `<section class="band skills" id="habilidades">
  <div class="wrap">
    ${head2(t.skillsTitle)}
    <div class="cols2">
      <div class="panel"><h3>${esc(t.skillsSec)}</h3>${block(s.sec)}</div>
      <div class="panel"><h3>${esc(t.skillsDev)}</h3>${block(s.dev)}</div>
    </div>
  </div>
</section>`;
}

function experience(t) {
  return `<section class="band exp" id="experiencia">
  <div class="wrap">
    ${head2(t.expTitle)}
    <ol class="timeline">
      ${t.exp.map(([when, what, where, detail]) => `<li><span class="when">${esc(when)}</span><div><h3>${esc(what)} <span>· ${esc(where)}</span></h3><p>${esc(detail)}</p></div></li>`).join('')}
    </ol>
    <p class="langs"><b>${esc(t.langsTitle)}:</b> ${esc(t.langs)}</p>
  </div>
</section>`;
}

function contact(t) {
  return `<section class="band contact" id="contacto">
  <div class="wrap">
    <h2>${title(t.contactTitle)}</h2>
    <p class="sub">${esc(t.contactText)}</p>
    <div class="cta">
      ${ext(site.linkedin, `${icon.in}<span>LinkedIn</span>`, 'btn primary')}
      ${ext(site.github, `${icon.gh}<span>github.com/santyxswc</span>`, 'btn')}
    </div>
  </div>
</section>`;
}

function footer(t) {
  return `<footer class="foot">
  <div class="wrap">
    <p>${esc(t.footer)} ${ext(site.repo, esc(t.source))}</p>
    <p>© 2026 Santiago Caicedo</p>
  </div>
</footer>`;
}

export function page(lang) {
  const t = i18n[lang];
  const base = lang === 'es' ? '' : '../';
  const path = lang === 'es' ? '' : 'en/';
  return `${head(t, base, path)}
<body>
<div class="matrix" aria-hidden="true"></div>
${header(t, base)}
<main id="contenido">
${hero(t, base)}
${security(t)}
${projects(t, base)}
${skills(t)}
${experience(t)}
${contact(t)}
</main>
${footer(t)}
</body>
</html>
`;
}

export function notFound() {
  const t = i18n.es;
  const e = i18n.en;
  // 404 se sirve en cualquier ruta, así que usa rutas absolutas.
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self'; style-src 'self'; font-src 'self'; script-src 'none'; base-uri 'none'; form-action 'none'">
<meta name="robots" content="noindex">
<title>404 · Santiago Caicedo</title>
<link rel="stylesheet" href="/assets/styles.css">
</head>
<body>
<div class="matrix" aria-hidden="true"></div>
<main class="band nf">
  <div class="wrap">
    <p class="role">404</p>
    <h1>${esc(t.notFound)}</h1>
    <p lang="en">${esc(e.notFound)}</p>
    <p class="cta"><a class="btn primary" href="/">${esc(t.back)}</a> <a class="btn" href="/en/" lang="en">${esc(e.back)}</a></p>
  </div>
</main>
</body>
</html>
`;
}
