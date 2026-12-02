import { test, expect } from '@playwright/test'
const widths=[320,375,390,430,768,1024,1440]
for(const width of widths)for(const lang of ['en','my'])test(`${width}px ${lang}: layout, anchors, photos and gifts`,async({page},info)=>{
  await page.setViewportSize({width,height:900})
  const errors=[];page.on('pageerror',e=>errors.push(e.message))
  await page.goto('/')
  if(lang==='my')await page.getByRole('button',{name:'မြန်မာ',exact:true}).click()
  await expect(page.locator('html')).toHaveAttribute('lang',lang)
  await expect(page.locator('h1')).toContainText('Thinzar')
  const overflow=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}))
  expect(overflow.scroll).toBeLessThanOrEqual(overflow.client)
  for(const link of await page.locator('.nav-links a').all()) {
    const href=await link.getAttribute('href');await expect(page.locator(href)).toHaveCount(1)
    await link.click();await expect(page).toHaveURL(new RegExp(href+'$'))
  }
  await page.locator('#gifts button[aria-controls="gift-options"]').click()
  await expect(page.locator('#gift-options')).toBeVisible()
  await expect(page.locator('#gift-options img')).toHaveCount(2)
  await expect(page.locator('#gift-options a')).toHaveCount(0)
  await expect(page.locator('form,audio,input')).toHaveCount(0)
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy()
  for(const image of await page.locator('img').all()) {
    await image.scrollIntoViewIfNeeded();await expect(image).toHaveJSProperty('complete',true)
    expect(await image.evaluate(el=>el.naturalWidth)).toBeGreaterThan(0)
  }
  expect(errors).toEqual([])
  if(width===390||width===1440){await page.goto('/');if(lang==='my')await page.getByRole('button',{name:'မြန်မာ',exact:true}).click();await page.screenshot({path:info.outputPath(`hero-${width}-${lang}.png`)});await page.locator('#timeline').scrollIntoViewIfNeeded();await page.screenshot({path:info.outputPath(`timeline-${width}-${lang}.png`)})}
})
test('language persists and expired historical date is graceful',async({page})=>{
  await page.goto('/');await page.getByRole('button',{name:'မြန်မာ',exact:true}).click();await page.reload();await expect(page.locator('html')).toHaveAttribute('lang','my')
  await expect(page.locator('#countdown')).toContainText('ဘဝသစ်ခရီး');await expect(page.locator('#countdown .countdown-number')).toHaveCount(0)
})
test('demo countdown is labeled and leaves the historical date unchanged',async({page})=>{
  await page.goto('/tests/harness.html?mode=countdown');await expect(page.locator('[data-demo-countdown]')).toBeVisible();await expect(page.locator('#home')).toContainText('October 31, 2026');await expect(page.locator('.countdown-number')).toHaveCount(4)
  const before=await page.locator('.countdown-number').last().innerText();await expect.poll(()=>page.locator('.countdown-number').last().innerText()).not.toBe(before)
})
test('customer configuration changes names, colors, timeline, people and gift actions',async({page})=>{
  await page.goto('/tests/harness.html?mode=customer');await expect(page.locator('h1')).toContainText('Emma');await expect(page.locator('.demo-bar')).toHaveCount(0)
  await expect(page.locator('#timeline')).toContainText('Fictional ceremony');await expect(page.locator('#entourage')).toContainText('Alex')
  expect(await page.locator('.invitation').evaluate(el=>getComputedStyle(el).getPropertyValue('--wedding-primary').trim())).toBe('#234567')
  await page.locator('#gifts button[aria-controls]').click();await expect(page.locator('#gifts a')).toHaveAttribute('href','https://registry.emma-and-james.test/list');await expect(page.locator('.gift-account')).toContainText('fictional-gift-account')
  await page.getByRole('button',{name:'မြန်မာ',exact:true}).click();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy()
})
test('disabled optional sections remove their anchors and navigation',async({page})=>{
  await page.goto('/tests/harness.html?mode=minimal');for(const id of ['timeline','entourage','gifts','countdown','dress-code','closing']){await expect(page.locator(`#${id}`)).toHaveCount(0);await expect(page.locator(`.nav-links a[href="#${id}"]`)).toHaveCount(0)}
})
test('demo mode sanitizes even mistakenly configured real gift values',async({page})=>{
  await page.goto('/tests/harness.html?mode=unsafe-gifts');await page.locator('#gifts button[aria-controls]').click();await expect(page.locator('#gifts')).not.toContainText('DO_NOT_RENDER_ACCOUNT');await expect(page.locator('#gift-options a')).toHaveCount(0);await expect(page.locator('#gift-options img')).toHaveAttribute('src','/images/gifts/sample-qr.svg')
})

test('keyboard skip link and language controls work',async({page})=>{
  await page.goto('/');await page.keyboard.press('Tab');await expect(page.locator('.skip-link')).toBeFocused();await page.keyboard.press('Enter');await expect(page).toHaveURL(/#invitation-main$/)
  await page.getByRole('button',{name:'မြန်မာ',exact:true}).focus();await page.keyboard.press('Space');await expect(page.locator('html')).toHaveAttribute('lang','my')
})
