const { chromium } = require('@playwright/test')

;(async () => {
  const browser = await chromium.launch({ headless: true, channel: 'msedge' })
  const page = await browser.newPage()
  const errors = []
  const requests = []

  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push('console:' + msg.text())
  })
  page.on('request', (req) => {
    const u = req.url()
    if (
      u.includes('4173') ||
      u.includes('4174') ||
      u.includes('remoteEntry') ||
      u.includes('federation')
    ) {
      requests.push(u)
    }
  })

  await page.goto('http://localhost:3001', { waitUntil: 'networkidle', timeout: 60000 })
  await page.getByRole('button', { name: /open chat/i }).click()
  await page.waitForTimeout(10000)

  const embed = await page.locator('[data-pofchat-embed="true"]').count()
  const embedRoot = await page.locator('.pofchat-embed-root').count()
  const loading = await page.getByText('Loading chat').count()

  console.log(
    JSON.stringify(
      {
        embed,
        embedRoot,
        loading,
        requestCount: requests.length,
        requests: requests.slice(0, 20),
        errors: errors.slice(0, 20),
        url: page.url(),
      },
      null,
      2,
    ),
  )

  await browser.close()
})().catch((e) => {
  console.error('PLAYWRIGHT_FAIL', e)
  process.exit(1)
})
