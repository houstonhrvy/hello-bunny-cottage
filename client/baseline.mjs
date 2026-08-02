import { chromium } from 'playwright'
const CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe'

async function measure(width, height) {
  const browser = await chromium.launch({ executablePath: CHROME_PATH, headless: true })
  const page = await browser.newPage({ viewport: { width, height } })
  await page.goto('http://localhost:4186/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(1200)
  // Ang entrance walk-in animation ay hindi maaasahang matapos sa
  // loob ng fixed na wait kapag sabay-sabay na naglu-launch ng
  // maraming Chromium instance (resource contention) — direktang
  // i-force ang camera sa known resting transform sa halip na
  // umasa sa timing ng animation, para 100% deterministic ang
  // measurement kahit ano pang oras umabot ang paglipat.
  await page.evaluate(() => {
    const cam = document.querySelector('.hall-camera')
    cam.style.transition = 'none'
    cam.style.transform = 'translate3d(0vw, 0vh, 0vw) rotateY(0deg) rotateX(0deg)'
  })
  await page.waitForTimeout(150)

  const data = await page.evaluate(() => {
    const wallLeft = document.querySelector('.hall-wall-left')
    const door = document.querySelector('.hall-door:not(.hall-door-end)')
    const artLg = document.querySelector('.hall-art-lg.hall-art-a') // near painting, left wall
    const artMd = document.querySelector('.hall-art-md.hall-art-c')
    const artSm = document.querySelector('.hall-art-sm.hall-art-b')
    const artGold = document.querySelector('.hall-art-gold')
    const runner = document.querySelector('.hall-runner')
    const floor = document.querySelector('.hall-floor')

    const wallRect = wallLeft.getBoundingClientRect()
    const doorRect = door.getBoundingClientRect()
    const runnerRect = runner.getBoundingClientRect()
    const floorRect = floor.getBoundingClientRect()

    const hallwayCs = getComputedStyle(document.querySelector('.hallway'))
    const viewportCs = getComputedStyle(document.querySelector('.hall-viewport'))

    return {
      windowH: window.innerHeight,
      windowW: window.innerWidth,
      hallceilVar: hallwayCs.getPropertyValue('--hallceil'),
      hallwVar: hallwayCs.getPropertyValue('--hallw'),
      perspective: viewportCs.perspective,
      wallTopY: wallRect.top, // proxy for ceiling visual height
      doorRect: { w: doorRect.width, h: doorRect.height, top: doorRect.top, bottom: doorRect.bottom },
      doorOffset: { w: door.offsetWidth, h: door.offsetHeight },
      artLg: artLg ? { w: artLg.getBoundingClientRect().width, offsetW: artLg.offsetWidth } : null,
      artMd: artMd ? { w: artMd.getBoundingClientRect().width, offsetW: artMd.offsetWidth } : null,
      artSm: artSm ? { w: artSm.getBoundingClientRect().width, offsetW: artSm.offsetWidth } : null,
      artGold: artGold ? { w: artGold.getBoundingClientRect().width, offsetW: artGold.offsetWidth } : null,
      runnerRect: { w: runnerRect.width, left: runnerRect.left },
      floorRect: { w: floorRect.width },
    }
  })

  console.log(`\n=== ${width}x${height} ===`)
  console.log('ceiling % of viewport height (wallTopY/windowH):', ((data.wallTopY / data.windowH) * 100).toFixed(1) + '%')
  console.log('door height % of viewport height:', ((data.doorRect.h / data.windowH) * 100).toFixed(1) + '%')
  console.log('door onscreen w/h (px):', data.doorRect.w.toFixed(1), '/', data.doorRect.h.toFixed(1))
  console.log('door authored (offset) w/h (px):', data.doorOffset.w, '/', data.doorOffset.h, '-> heightScale=', (data.doorRect.h / data.doorOffset.h).toFixed(3))
  console.log('painting onscreen widths (px): lg=', data.artLg?.w.toFixed(1), 'md=', data.artMd?.w.toFixed(1), 'sm=', data.artSm?.w.toFixed(1), 'gold=', data.artGold?.w.toFixed(1))
  console.log('painting authored widths (offsetWidth px): lg=', data.artLg?.offsetW, 'md=', data.artMd?.offsetW, 'sm=', data.artSm?.offsetW, 'gold=', data.artGold?.offsetW)
  console.log('runner (walkway) onscreen width vs floor onscreen width: runner=', data.runnerRect.w.toFixed(1), 'floor=', data.floorRect.w.toFixed(1))
  console.log('raw:', JSON.stringify(data))

  await browser.close()
}

for (const w of [375, 390, 414, 430]) {
  await measure(w, 844)
}
