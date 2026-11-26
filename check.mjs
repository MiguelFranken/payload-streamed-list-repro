import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const baseURL = process.env.BASE_URL || 'http://127.0.0.1:13457'
const browser = await chromium.launch()
try {
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 1100, height: 310 },
  })
  const login = await page.request.post('/api/users/login', {
    data: { email: 'admin@example.test', password: 'local-repro-only' },
  })
  assert.equal(login.status(), 200)
  await page.goto('/admin/collections/items')
  await page.getByText('Charlie', { exact: true }).waitFor()
  const search = page.locator('.collection-list .list-controls input').first()
  await search.focus()
  const initialScroll = await page.evaluate(() => {
    const list = document.querySelector('.collection-list')
    const nav = document.querySelector('.nav')
    if (!list || !nav) throw new Error('Missing admin list or navigation')
    window.listProbe = { list, blanked: false }
    new MutationObserver(() => {
      if (nav.getClientRects().length === 0) window.listProbe.blanked = true
    }).observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ['style'],
    })
    window.scrollTo(0, 50)
    return window.scrollY
  })
  // Use native keyboard input. Waiting for a different row count proves the RSC response landed.
  await page.keyboard.type('Alpha')
  await page.waitForFunction(
    () => document.querySelectorAll('.collection-list tbody tr').length === 1,
  )
  await page.getByText('Alpha', { exact: true }).waitFor()
  const result = await page.evaluate(() => ({
    sameDocument: Boolean(window.listProbe),
    sameList:
      window.listProbe?.list === document.querySelector('.collection-list'),
    blanked: window.listProbe?.blanked,
    finalScroll: window.scrollY,
  }))
  const drawerTrigger = page.getByText('Browse items', { exact: true }).first()
  await drawerTrigger.click({ trial: true })
  await page.evaluate(() => {
    window.listProbe.blanked = false
  })
  await drawerTrigger.click()
  const drawer = page.locator('.list-drawer')
  await drawer.getByText('Charlie', { exact: true }).waitFor()
  const drawerBlanked = await page.evaluate(() => window.listProbe.blanked)
  console.log({ initialScroll, ...result, drawerBlanked })
  assert.ok(initialScroll > 0, 'The fixture should allow scrolling')
  assert.equal(result.sameDocument, true)
  assert.equal(result.sameList, true)
  assert.equal(
    result.blanked,
    false,
    'The admin navigation disappeared during native list search',
  )
  assert.equal(
    result.finalScroll,
    initialScroll,
    'List search moved the viewport',
  )
  assert.equal(
    drawerBlanked,
    false,
    'Opening the list drawer hid the admin navigation',
  )
} finally {
  await browser.close()
}
