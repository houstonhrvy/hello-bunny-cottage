import { chromium } from 'playwright'
const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const SCRATCH = 'C:/Users/PC/AppData/Local/Temp/claude/c--Users-PC-Desktop-cottage-core-aesthetic/f0174763-e01e-4635-b1ca-a53e2894823b/scratchpad'

const browser = await chromium.launch({ executablePath: CHROME_PATH, headless: true })
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })
await page.goto('http://localhost:4186/', { waitUntil: 'networkidle' })
await page.waitForTimeout(1200)
await page.evaluate(() => {
  const cam = document.querySelector('.hall-camera')
  cam.style.transition = 'none'
  cam.style.transform = 'translate3d(0vw, 0vh, 0vw) rotateY(0deg) rotateX(0deg)'
})
await page.waitForTimeout(150)

const fr = await page.locator('.hall-art-lg.hall-art-a').first().boundingBox()
const clip = {
  x: Math.max(0, fr.x - fr.width * 0.6),
  y: Math.max(0, fr.y - fr.height * 0.3),
  width: fr.width * 2.2,
  height: fr.height * 1.6,
}
await page.screenshot({ path: `${SCRATCH}/shadow_crop_lg.png`, clip })
console.log('lg frame:', JSON.stringify(fr))

// also crop the gold frame for comparison
const gr = await page.locator('.hall-art-gold').first().boundingBox()
const clip2 = {
  x: Math.max(0, gr.x - gr.width * 0.6),
  y: Math.max(0, gr.y - gr.height * 0.3),
  width: gr.width * 2.2,
  height: gr.height * 1.6,
}
await page.screenshot({ path: `${SCRATCH}/shadow_crop_gold.png`, clip: clip2 })
console.log('gold frame:', JSON.stringify(gr))

await browser.close()
