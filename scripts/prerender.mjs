#!/usr/bin/env node
/**
 * @license MIT
 * ============================================================================
 * scripts/prerender.mjs — 9-Language Static SSG, OpenGraph & Sitemap Compiler
 * Property: https://cedarrun.raggiesoft.com (raggiesoft-cedar-run)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL MULTILINGUAL NODE.JS SSG GUIDE):
 *   What does this script do at the end of `npm run build`?
 *     1. Reads the Vite-compiled `dist/index.html` shell (with hashed `/assets/*`
 *        bundle URLs already injected).
 *     2. Imports our compiled SolidJS server renderer (`.ssr-temp/entry-server.js`)
 *        containing all 9 network locale packs (`en-us`, `x-valdauran`, `fr-ca`,
 *        `en-gb`, `en-ca`, `de`, `fr`, `cs`, `la`).
 *     3. Pre-renders:
 *        - Default `en-us` root routes (`dist/index.html`, `dist/<slug>.html`,
 *          `dist/<slug>/index.html`, and `dist/404.html`) for cookie-less bots
 *          and canonical link-preview crawlers.
 *        - Internal `dist/_locales/<code>/` HTML trees for ALL 9 LANGUAGES
 *          (`7 pages × 9 locales = 63 pre-rendered HTML files`), served in
 *          `< 0.1ms` at clean slug-free URLs by Nginx's `$cedarrun_locale_dir`
 *          `rs_valdaura_locale` cookie / `?lang=` map!
 *     4. Enforces RaggieSoft's strict SEO & Multilingual Charter gates:
 *        - `<= 60` character `<title>` and `<= 155` character `<meta description>`
 *          across every page in all 9 languages.
 *        - Stamps `<html lang="x-valdauran" translate="no" class="notranslate">`
 *          and `<meta name="google" content="notranslate">` on `x-valdauran`
 *          so browser auto-translate never corrupts Valdauràn spelling!
 *        - Verifies zero acute accents (`é, á, í, ó, ú`) leak into `x-valdauran`
 *          UI strings (Valdauràn uses grave accents `à, è, ì, ò, ù` exclusively).
 * ============================================================================
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const ssrDir = path.join(projectRoot, '.ssr-temp');

const SITE_ORIGIN = 'https://cedarrun.raggiesoft.com';
const INDEXNOW_KEY = '726167676965736f6674696e6465786e';

/**
 * Escapes `<`, `>`, `&`, and `"` inside HTML attribute strings so titles and
 * descriptions always produce valid HTML5.
 */
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Stamps locale-specific attributes onto the root `<html>` tag of `baseTemplate`.
 * When `suppressTranslate` is true (`x-valdauran`), stamps `translate="no" class="notranslate"`.
 */
function localizeHtmlOpeningTag(templateStr, pack) {
  const attrs = [
    `lang="${escapeHtml(pack.htmlLang)}"`,
    `data-site-locale="${escapeHtml(pack.code)}"`,
    ...(pack.suppressTranslate ? ['translate="no"', 'class="notranslate"'] : []),
    'data-forest-mode="auto"'
  ].join(' ');

  return templateStr.replace(/<html\b[^>]*>/i, `<html ${attrs}>`);
}

/**
 * Builds the route-specific `<head>` SEO, OpenGraph, Twitter Card, Favicon, and
 * Schema.org JSON-LD block (strictly enforcing <= 60 char title & <= 155 char description).
 */
function buildSeoHeadBlock({
  pack,
  seoTitle,
  seoDescription,
  canonicalUrl,
  ogImage,
  noindex = false
}) {
  if (seoTitle.length > 60) {
    throw new Error(
      `[${pack.code}] SEO Title exceeds 60 characters (${seoTitle.length}): "${seoTitle}"`
    );
  }
  if (seoDescription.length > 155) {
    throw new Error(
      `[${pack.code}] SEO Description exceeds 155 characters (${seoDescription.length}): "${seoDescription}"`
    );
  }

  const robotsContent = noindex ? 'noindex,follow' : 'index,follow';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_ORIGIN}/#website`,
        url: `${SITE_ORIGIN}/`,
        name: 'Cedar Run — RaggieSoft Story Crossroads World',
        description: seoDescription,
        inLanguage: pack.htmlLang,
        creator: {
          '@type': 'Person',
          name: 'Michael P. Ragsdale',
          url: 'https://michaelpragsdale.com'
        },
        publisher: {
          '@type': 'Organization',
          name: 'RaggieSoft',
          url: 'https://raggiesoft.com'
        }
      },
      {
        '@type': 'Book',
        '@id': 'https://books.raggiesoft.com/cedar-run#book',
        name: 'Cedar Run',
        url: 'https://books.raggiesoft.com/cedar-run',
        author: {
          '@type': 'Person',
          name: 'Michael P. Ragsdale',
          url: 'https://michaelpragsdale.com'
        },
        genre: ['Interactive Fiction', 'Wilderness Survival', 'Contemporary Literary Fiction'],
        inLanguage: 'en-US',
        license: 'https://creativecommons.org/licenses/by-sa/4.0/'
      }
    ]
  };

  const cleanExt = String(ogImage).split(/[?#]/)[0].toLowerCase();
  const mimeType = cleanExt.endsWith('.png')
    ? 'image/png'
    : cleanExt.endsWith('.webp')
      ? 'image/webp'
      : 'image/jpeg';

  const lines = [
    `<title>${escapeHtml(seoTitle)}</title>`,
    `<meta name="description" content="${escapeHtml(seoDescription)}" />`,
    `<meta name="robots" content="${robotsContent}" />`,
    ...(pack.suppressTranslate ? ['<meta name="google" content="notranslate" />'] : []),
    ...(noindex ? [] : [`<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`]),
    `<link rel="icon" type="image/svg+xml" href="https://assets.raggiesoft.com/raggiesoft-books/images/logos/story-crossroads-seal-3way.svg" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${escapeHtml(pack.ogLocale)}" />`,
    `<meta property="og:site_name" content="Cedar Run — RaggieSoft Story Crossroads" />`,
    `<meta property="og:logo" content="https://assets.raggiesoft.com/raggiesoft-books/images/logos/story-crossroads-logo-3way-512.png" />`,
    `<meta property="og:title" content="${escapeHtml(seoTitle)}" />`,
    `<meta property="og:description" content="${escapeHtml(seoDescription)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`,
    `<meta property="og:image:secure_url" content="${escapeHtml(ogImage)}" />`,
    `<meta property="og:image:type" content="${mimeType}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="675" />`,
    `<meta property="og:image:alt" content="Cedar Run — Luke, Tessa, and Sadie Bridger in Colville National Forest" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(seoTitle)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seoDescription)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
    `<meta name="twitter:image:alt" content="Cedar Run — Luke, Tessa, and Sadie Bridger in Colville National Forest" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
  ];

  return lines.join('\n    ');
}

/**
 * Validates that Valdauràn (`x-valdauran`) translated strings use grave accents
 * (`à, è, ì, ò, ù`) exclusively and never leak acute vowels (`á, é, í, ó, ú`).
 */
function verifyValdauranOrthography(valdauranPack, valdauranAboutPack) {
  const acutePattern = /[áéíóúÁÉÍÓÚ]/;
  const checkString = (label, value) => {
    if (typeof value === 'string' && acutePattern.test(value)) {
      throw new Error(
        `[Valdauràn Orthography Gate] Found banned acute accent in ${label}: "${value}"`
      );
    }
  };

  const inspectBundle = (prefix, bundle) => {
    for (const [key, val] of Object.entries(bundle)) {
      if (key === 'songs') continue; // `songs[].excerptLyrics` stay in original English
      if (typeof val === 'string') {
        checkString(`${prefix}.${key}`, val);
      } else if (Array.isArray(val)) {
        val.forEach((item, idx) => {
          if (typeof item === 'string') {
            checkString(`${prefix}.${key}[${idx}]`, item);
            return;
          }
          for (const [subK, subV] of Object.entries(item)) {
            if (typeof subV === 'string') checkString(`${prefix}.${key}[${idx}].${subK}`, subV);
            if (Array.isArray(subV)) {
              subV.forEach((s, sIdx) =>
                checkString(`${prefix}.${key}[${idx}].${subK}[${sIdx}]`, s)
              );
            }
          }
        });
      }
    }
  };

  inspectBundle('world', valdauranPack);
  inspectBundle('about', valdauranAboutPack);
}

/**
 * Writes a rendered HTML string to `<baseOutDir>/index.html` (for `'/'`) or both
 * `<baseOutDir>/<slug>.html` and `<baseOutDir>/<slug>/index.html` (for sub-routes).
 */
function writeRouteHtmlFiles(baseOutDir, routePath, fullHtml) {
  fs.mkdirSync(baseOutDir, { recursive: true });
  if (routePath === '/') {
    fs.writeFileSync(path.join(baseOutDir, 'index.html'), fullHtml, 'utf-8');
  } else {
    const slug = routePath.replace(/^\//, '');
    const flatHtmlPath = path.join(baseOutDir, `${slug}.html`);
    fs.mkdirSync(path.dirname(flatHtmlPath), { recursive: true });
    fs.writeFileSync(flatHtmlPath, fullHtml, 'utf-8');
    const nestedDir = path.join(baseOutDir, slug);
    fs.mkdirSync(nestedDir, { recursive: true });
    fs.writeFileSync(path.join(nestedDir, 'index.html'), fullHtml, 'utf-8');
  }
}

async function main() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing client build template at ${templatePath}. Run 'vite build' first.`);
  }
  const baseTemplate = fs.readFileSync(templatePath, 'utf-8');

  const ssrEntryFile = fs
    .readdirSync(ssrDir)
    .find((f) => f.startsWith('entry-server.') && (f.endsWith('.js') || f.endsWith('.mjs')));
  if (!ssrEntryFile) {
    throw new Error(`Could not locate compiled entry-server bundle inside ${ssrDir}`);
  }
  const ssrModuleUrl = pathToFileURL(path.join(ssrDir, ssrEntryFile)).href;
  const {
    renderRoute,
    SUPPORTED_CEDAR_RUN_LOCALES,
    getCedarRunLocalePack,
    getCedarRunAboutPack
  } = await import(ssrModuleUrl);

  // Enforce 6-rule grave-accent Valdauràn orthography across BOTH world & about bundles
  verifyValdauranOrthography(
    getCedarRunLocalePack('x-valdauran'),
    getCedarRunAboutPack('x-valdauran')
  );

  const todayIso = new Date().toISOString().slice(0, 10);
  const sitemapUrls = [];
  let totalLocalizedHtmlPages = 0;

  // 1. Pre-render ALL 9 locales into `dist/_locales/<code>/` (plus root `dist/` for `en-us`)
  for (const localeCode of SUPPORTED_CEDAR_RUN_LOCALES) {
    const pack = getCedarRunLocalePack(localeCode);
    const aboutPack = getCedarRunAboutPack(localeCode);
    const allLocaleRoutes = [
      pack.routes[0],
      ...aboutPack.aboutRoutes,
      ...pack.routes.slice(1)
    ];
    const localizedShell = localizeHtmlOpeningTag(baseTemplate, pack);
    const localeOutDir = path.join(distDir, '_locales', localeCode);

    for (const route of allLocaleRoutes) {
      const canonicalUrl = route.path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${route.path}`;
      const { html, hydrationScript } = renderRoute(route.path, localeCode);
      const headBlock = buildSeoHeadBlock({
        pack,
        seoTitle: route.seoTitle,
        seoDescription: route.seoDescription,
        canonicalUrl,
        ogImage: route.ogImage,
        noindex: false
      });

      const fullHtml = localizedShell
        .replace('<!--SSR_HEAD-->', headBlock)
        .replace('<!--SSR_HYDRATION-->', hydrationScript)
        .replace('<!--SSR_SKIP_LINK-->', escapeHtml(pack.skipLink))
        .replace('<!--SSR_OUTLET-->', html);

      // Write into `dist/_locales/<localeCode>/...`
      writeRouteHtmlFiles(localeOutDir, route.path, fullHtml);
      totalLocalizedHtmlPages++;

      // For canonical default `en-us`, also write to top-level `dist/...`
      if (localeCode === 'en-us') {
        writeRouteHtmlFiles(distDir, route.path, fullHtml);
        sitemapUrls.push(canonicalUrl);
      }
    }

    // Pre-render localized `404.html` inside `dist/_locales/<localeCode>/404.html`
    {
      const { html, hydrationScript } = renderRoute('/404', localeCode);
      const head404 = buildSeoHeadBlock({
        pack,
        seoTitle: pack.notFoundSeoTitle,
        seoDescription: pack.notFoundSeoDescription,
        canonicalUrl: `${SITE_ORIGIN}/404`,
        ogImage: 'https://assets.raggiesoft.com/raggiesoft-books/images/covers/og/cedar-run.jpg',
        noindex: true
      });
      const html404 = localizedShell
        .replace('<!--SSR_HEAD-->', head404)
        .replace('<!--SSR_HYDRATION-->', hydrationScript)
        .replace('<!--SSR_SKIP_LINK-->', escapeHtml(pack.skipLink))
        .replace('<!--SSR_OUTLET-->', html);

      fs.writeFileSync(path.join(localeOutDir, '404.html'), html404, 'utf-8');
      totalLocalizedHtmlPages++;

      if (localeCode === 'en-us') {
        fs.writeFileSync(path.join(distDir, '404.html'), html404, 'utf-8');
      }
    }

    console.log(
      `  ✓ Prerendered [${localeCode}] (${pack.nativeName}) -> ${allLocaleRoutes.length} routes + 404.html`
    );
  }

  // 2. Emit clean slug-free `sitemap.xml`, `robots.txt`, and IndexNow verification key
  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapUrls.map(
      (loc) => `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${todayIso}</lastmod>\n  </url>`
    ),
    '</urlset>',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  const robotsTxt = [
    '# Cedar Run Wilderness Launchpad (https://cedarrun.raggiesoft.com)',
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
    ''
  ].join('\n');
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');
  fs.writeFileSync(path.join(distDir, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY, 'utf-8');

  // 3. Remove temporary `.ssr-temp/` directory
  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(
    `✅ Cedar Run 9-Language SolidJS SSG build complete (${sitemapUrls.length} slug-free canonical routes × ${SUPPORTED_CEDAR_RUN_LOCALES.length} locales = ${totalLocalizedHtmlPages} pre-rendered HTML documents).`
  );
}

main().catch((err) => {
  console.error('❌ Cedar Run prerender failed:', err);
  process.exit(1);
});
