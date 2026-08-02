import { chromium } from 'playwright'
const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe'

async function measure(run) {
  const browser = await chromium.launch({ executablePath: CHROME_PATH, headless: true })
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
  await page.goto('http://localhost:4186/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(2500)
  const data = await page.evaluate(() => {
    const art = document.querySelector('.hall-art-lg.hall-art-a')
    const cam = document.querySelector('.hall-camera')
    return {
      transform: getComputedStyle(cam).transform,
      artW: art.getBoundingClientRect().width,
    }
  })
  console.log(`run ${run}:`, JSON.stringify(data))
  await browser.close()
}

for (let i = 1; i <= 5; i++) {
  await measure(i)
}
