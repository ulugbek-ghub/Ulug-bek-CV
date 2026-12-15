import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { site, skills } from '../src/data/site.js'
import { computeIsForward } from '../src/lib/navigation.js'
import { PAGE_META, NOT_FOUND_META, SITE_URL, getPageMeta } from '../src/lib/seo.js'

const root = fileURLToPath(new URL('../', import.meta.url))

test('contact details use real, non-placeholder values', () => {
  assert.equal(site.email, 'ulugbek.github@gmail.com')
  assert.ok(!site.email.includes('@email.com'))
  assert.match(site.phone, /^\+998\d{9}$/)
  assert.match(site.github, /^https:\/\/github\.com\//)
  assert.match(site.instagram, /^https:\/\/www\.instagram\.com\//)
})

test('skills all have valid percentages and icon slugs', () => {
  assert.ok(skills.length > 0)
  for (const skill of skills) {
    assert.ok(skill.name)
    assert.match(skill.slug, /^[a-z0-9]+$/)
    assert.ok(skill.percentage >= 0 && skill.percentage <= 100)
  }
})

test('page metadata covers every app route and the not-found state', () => {
  for (const route of ['/', '/about', '/projects', '/contact']) {
    assert.equal(getPageMeta(route), PAGE_META[route])
    assert.ok(PAGE_META[route].title)
    assert.ok(PAGE_META[route].description)
  }

  assert.equal(getPageMeta('/about/'), PAGE_META['/about'])
  assert.equal(getPageMeta('/missing'), NOT_FOUND_META)
  assert.equal(NOT_FOUND_META.noIndex, true)
  assert.match(SITE_URL, /^https:\/\//)
})

test('page transition direction follows the visible navigation order', () => {
  assert.equal(computeIsForward('/projects', null), true)
  assert.equal(computeIsForward('/projects', '/'), true)
  assert.equal(computeIsForward('/about', '/projects'), true)
  assert.equal(computeIsForward('/contact', '/'), true)
  assert.equal(computeIsForward('/projects', '/about'), false)
  assert.equal(computeIsForward('/', '/about'), false)
  assert.equal(computeIsForward('/unknown', '/about'), true)
})

test('built entry HTML contains SEO and accessibility basics', () => {
  const html = readFileSync(`${root}index.html`, 'utf8')
  assert.match(html, /<html lang="en">/)
  assert.match(html, /<title>/)
  assert.match(html, /rel="canonical"/)
  assert.match(html, /property="og:image"/)
  assert.match(html, /name="twitter:card"/)
  assert.match(html, /rel="manifest"/)
  assert.match(html, /href="\/favicon\.svg"/)
})

test('deployment files expose known routes, a real 404, and SEO files', () => {
  const vercel = JSON.parse(readFileSync(`${root}vercel.json`, 'utf8'))
  const rewriteSources = vercel.rewrites.map((rewrite) => rewrite.source)
  assert.deepEqual(rewriteSources, ['/about', '/projects', '/contact'])
  assert.equal(vercel.trailingSlash, false)

  const headerSources = vercel.headers.map((entry) => entry.source)
  assert.ok(headerSources.includes('/(.*)'))
  assert.ok(headerSources.includes('/assets/(.*)'))

  for (const file of [
    'public/404.html',
    'public/robots.txt',
    'public/sitemap.xml',
    'public/manifest.webmanifest',
    'public/favicon.svg',
    'public/icons.svg',
    'public/apple-touch-icon.png',
  ]) {
    assert.ok(existsSync(`${root}${file}`), `missing ${file}`)
  }
})

test('the heavyweight shader dependency and accidental root file are gone', () => {
  const pkg = JSON.parse(readFileSync(`${root}package.json`, 'utf8'))
  assert.equal(pkg.dependencies.shaders, undefined)
  assert.ok(pkg.scripts.test)
  assert.ok(pkg.scripts.check)
  assert.equal(existsSync(`${root}main`), false)
  assert.equal(existsSync(`${root}src/components/BrushedMetalCanvas.jsx`), false)
})
