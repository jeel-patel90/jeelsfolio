// Runs after `npm run build`: writes real HTML for every route so search engines can read it.
const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const root = path.join(__dirname, '..');
const out = path.join(root, '.ssr', 'server.js');

esbuild.buildSync({
  entryPoints: [path.join(__dirname, 'entry-server.js')],
  outfile: out,
  bundle: true,
  platform: 'node',
  jsx: 'automatic',
  loader: { '.js': 'jsx' },
  define: { 'process.env.NODE_ENV': '"production"' },
});

const { render, getSeo, paths, person } = require(out);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const template = fs
  .readFileSync(path.join(root, 'build', 'index.html'), 'utf8')
  .replace(/<title>.*?<\/title>/s, '')
  .replace(/<meta name="description"[^>]*>/, '');

paths.forEach((route) => {
  const seo = getSeo(route);
  const head = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}">`,
    `<link rel="canonical" href="${seo.url}">`,
    '<meta property="og:type" content="website">',
    `<meta property="og:title" content="${esc(seo.title)}">`,
    `<meta property="og:description" content="${esc(seo.description)}">`,
    `<meta property="og:url" content="${seo.url}">`,
    `<meta property="og:image" content="${seo.image}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`,
  ].join('');
  const html = template
    .replace('</head>', () => `${head}</head>`)
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${route}">${render(route)}</div>`);
  const file = path.join(root, 'build', route === '/' ? 'index.html' : `${route.slice(1)}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  console.log('prerendered', route);
});

fs.rmSync(path.join(root, '.ssr'), { recursive: true, force: true });
