import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'
import { profile, projects, skills, jobs } from './content.mjs'

const site = 'https://gh0stwheel-labs.github.io'
const github = 'https://github.com/gh0stwheel-labs'
const game = 'https://store.steampowered.com/app/4839350/'
const email = 'nikita.v.baranov@gmail.com'
const output = new URL('./docs/', import.meta.url)

// A reload can revalidate the HTML while the browser still reuses older CSS.
// Derive the asset URLs from the sources, including those used for PDF and social previews.
const revision = createHash('sha256')
for (const input of [
  'build.mjs', 'content.mjs', 'preview.css', 'docs/style.css', 'docs/print.css',
  'docs/assets/icon.svg', 'docs/assets/nikita-baranov.jpg',
  ...projects.map(project => `docs/assets/${project.repo}.svg`),
]) {
  revision.update(await readFile(new URL(input, import.meta.url)))
}
const version = revision.digest('hex')
const asset = path => `${path}?v=${version}`

const paths = {
  gamepad: 'M7.5 5.5h9c3 0 4 2.5 4.7 6l.8 4.2c.6 3.5-2 4.6-4.1 2.6l-2.8-3h-6.2l-2.8 3C4 20.3 1.4 19.2 2 15.7l.8-4.2c.7-3.5 1.7-6 4.7-6ZM6 10.5h4M8 8.5v4m7-1h.1M18 9.5h.1',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
  arrow: 'M5 19 19 5M6.5 5H19v12.5',
  up: 'M12 21V4M5 11l7-7 7 7',
  mail: 'M4 4.5h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2ZM2 7l10 7L22 7',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6.5V12l4 2.5',
  linkedin: 'M3 2h18a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm2 7v10h3V9Zm1.5-5.1a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 1 0 0-3.6ZM10 9v10h3v-5.4c0-2.7 3.4-2.9 3.4 0V19h3v-6c0-4.8-4.9-5.1-6.5-2.7V9Z',
  github: 'M12 .8a11.5 11.5 0 0 0-3.64 22.4c.58.11.79-.25.79-.55v-2.14c-3.21.7-3.89-1.36-3.89-1.36-.52-1.34-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.04 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.3-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.06a4.47 4.47 0 0 1 1.19 3.1c0 4.42-2.7 5.39-5.27 5.68.42.36.78 1.06.78 2.14v3.15c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .8Z',
}

function icon(name) {
  const solid = ['github', 'linkedin'].includes(name)
  const style = solid ? 'fill="currentColor" fill-rule="evenodd"' : 'fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"'
  return `<svg class="icon icon-${name}" aria-hidden="true" viewBox="0 0 24 24" ${style}><path d="${paths[name]}"/></svg>`
}

function render(lang, pdf) {
  const t = profile[lang]
  const ru = lang === 'ru'
  const title = `${t.name} — AI Engineer`
  const months = (ru ? 'янв фев мар апр май июн июл авг сен окт ноя дек' : 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec').split(' ')
  const date = value => {
    if (!value) return t.present
    const [year, month] = value.split('-')
    return `<time datetime="${value}">${months[Number(month) - 1]} ${year}</time>`
  }
  const job = item => `
    <article class="job">
      <div class="job-heading">
        <h3>${item.url ? `<a href="${item.url}">${item.company} ${icon('arrow')}</a>` : item.company}</h3>
        <span class="dates">${date(item.start)} – ${date(item.end)}</span>
      </div>
      <p class="position">${item.role}</p>
      <ul>${item[lang].map(line => `<li>${line}</li>`).join('')}</ul>
      ${item.stack ? `<p class="stack">${item.stack}</p>` : ''}
    </article>`

  const project = item => {
    const demo = `${site}/${item.repo}/${ru && item.ruDemo ? 'ru.html' : ''}`
    return `
    <article class="project">
      <a class="project-link" href="${demo}" aria-label="${item.name} · ${t.demo}">
        <span class="art"><img src="${asset(`assets/${item.repo}.svg`)}" alt="" width="320" height="210"></span>
        <h3>${item.name}</h3>
      </a>
      <p>${item[lang]}</p>
      <div class="links">
        <a href="${demo}" aria-label="${item.name} · ${t.demo}">${t.demo} ${icon('arrow')}</a>
        <a class="source" href="${github}/${item.repo}" aria-label="${item.name} · ${t.code}">${icon('github')} ${t.code}</a>
      </div>
    </article>`
  }

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${t.intro}">
  <meta name="theme-color" content="#fcfcfa">
  <link rel="icon" type="image/svg+xml" href="${asset('assets/icon.svg')}">
  <link rel="canonical" href="${site}/cv/${ru ? 'ru.html' : ''}">
  <link rel="alternate" hreflang="en" href="${site}/cv/">
  <link rel="alternate" hreflang="ru" href="${site}/cv/ru.html">
  ${pdf ? `<link rel="alternate" type="application/pdf" href="${asset(pdf)}">` : ''}
  <meta property="og:type" content="profile">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${t.intro}">
  <meta property="og:url" content="${site}/cv/${ru ? 'ru.html' : ''}">
  <meta property="og:image" content="${site}/cv/${asset(`assets/preview-${lang}.png`)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preload" href="assets/manrope.ttf" as="font" type="font/ttf" crossorigin>
  <link rel="stylesheet" href="${asset('style.css')}">
  <link rel="stylesheet" href="${asset('print.css')}" media="print">
</head>
<body id="top">
<main>
  <header>
    <div class="portrait"><img src="${asset('assets/nikita-baranov.jpg')}" width="960" height="1280" alt="${t.name}" fetchpriority="high"></div>
    <div class="identity">
      <h1>${t.name}</h1>
      <p class="role">${t.headline}</p>
      <p class="print-role">${t.background}</p>
    </div>
    <nav aria-label="${t.language}">
      <a href="index.html" hreflang="en" lang="en" aria-label="English"${ru ? '' : ' aria-current="page"'}>EN</a>
      <a href="ru.html" hreflang="ru" lang="ru" aria-label="Русский"${ru ? ' aria-current="page"' : ''}>RU</a>
    </nav>
    <p class="intro">${t.intro} <span class="delivery">${t.delivery}</span></p>
    ${pdf ? `<a class="download" href="${asset(pdf)}" download>${icon('download')} ${t.download}</a>` : ''}
  </header>

  <div class="sidebar">
  <section class="contact">
    <h2>${t.contact}</h2>
    <address>
      <a href="mailto:${email}">${icon('mail')} ${email}</a>
      <a href="https://www.linkedin.com/in/nbar/">${icon('linkedin')} linkedin.com/in/nbar</a>
      <a href="${github}">${icon('github')} github.com/gh0stwheel-labs</a>
      <span title="${t.timezone}">${icon('clock')} ${ru ? 'Часовой пояс · CET' : 'Central European Time (CET)'}</span>
    </address>
  </section>

  <section class="approach">
    <h2>${t.approachTitle}</h2>
    <ul>${t.approach.map(point => `<li>${point}</li>`).join('')}</ul>
  </section>

  <section class="skills">
    <h2>${t.skills}</h2>
    <dl>${skills.map(s => `
      <div><dt>${s[lang]}</dt>
        <dd>${s.tools}${s.detail ? `<span class="detail"> · ${s.detail[lang]}</span>` : ''}</dd></div>`).join('')}
    </dl>
  </section>

  <section class="education">
    <h2>${t.education}</h2>
    <h3>${t.school}</h3>
    <p>${t.faculty}</p>
    <p>${t.degrees[0]} · 2016–2018<br>${t.degrees[1]} · 2012–2016</p>
  </section>

  <section class="publication">
    <h2>${t.publication}</h2>
    <h3><a href="https://doi.org/10.1093/gigascience/giad015">DeepCT · GigaScience ${icon('arrow')}</a></h3>
    <p>${t.paper}</p>
  </section>
  </div>
  <div class="work">
  <section class="summary">
    <h2>${t.summaryTitle}</h2>
    <p>${t.background}. ${t.summary}</p>
    <p class="focus">${t.focus}</p>
    <p class="hobby">${icon('gamepad')}<strong>${t.hobby} <a href="${game}">${t.gameLink}</a></strong></p>
  </section>

  <section class="projects">
    <h2>${t.projects}</h2>
    ${projects.map(project).join('')}
  </section>
  <section class="experience">
    <h2>${t.experience}</h2>
    ${jobs.map(job).join('')}
  </section>
  </div>
</main>
<footer>
  <p>${t.name} · AI Engineer <a href="mailto:${email}">${t.availability}</a></p>
  <a class="back" href="#top">${t.top} ${icon('up')}</a>
</footer>
</body>
</html>
`
}

const browser = await chromium.launch()
try {
  for (const lang of Object.keys(profile)) {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
    const file = new URL(lang === 'en' ? 'index.html' : 'ru.html', output)
    const pdf = lang === 'en' ? 'Nikita-Baranov-CV-en.pdf' : null
    await writeFile(file, render(lang, pdf).replace(/ +$/gm, ''))
    await page.goto(file.href)
    if (pdf) await page.emulateMedia({ media: 'print' })
    await page.evaluate(async () => {
      await Promise.all(Array.from(document.images, img => img.decode()))
      await document.fonts.ready
      if ([...document.fonts].some(font => font.status === 'error')) throw new Error('Font failed to load')
    })
    if (pdf) {
      await page.pdf({ path: new URL(pdf, output).pathname, printBackground: true, preferCSSPageSize: true })
      await page.emulateMedia({ media: 'screen' })
    }
    await page.addStyleTag({ path: 'preview.css' })
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: new URL(`assets/preview-${lang}.png`, output).pathname })
    await page.close()
  }
} finally {
  await browser.close()
}
