import { chromium } from 'playwright'
const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe'

async function measure(width) {
  const browser = await chromium.launch({ executablePath: CHROME_PATH, headless: true })
  const page = await browser.newPage({ viewport: { width, height: 844 } })
  await page.goto('http://localhost:4186/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(2500)
  const data = await page.evaluate(() => {
    const wallLeft = document.querySelector('.hall-wall-left')
    const hallway = document.querySelector('.hallway')
    return {
      wallLeftTopComputed: getComputedStyle(wallLeft).top,
      wallLeftRectTop: wallLeft.getBoundingClientRect().top,
      matchMedia640: window.matchMedia('(max-width: 640px)').matches,
      innerWidth: window.innerWidth,
      innerHeight: window.innerHeight,
      devicePixelRatio: window.devicePixelRatio,
    }
  })
  console.log(`width=${width}:`, JSON.stringify(data))
  await browser.close()
}

for (const w of [375, 390, 414, 430]) {
  await measure(w)
}
