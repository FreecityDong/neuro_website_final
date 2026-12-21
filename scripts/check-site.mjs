import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:process.env.CHROME});
try{
 const page=await browser.newPage();
 const errors=[];
 page.setDefaultTimeout(6000);
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 for(const width of [390,1440]){
  await page.setViewportSize({width,height:844});
  for(const route of ['product','scenarios','about','how-it-works','privacy','experience','']){
   await page.goto('http://127.0.0.1:5182/'+route+(route?'/':''));
   await page.waitForSelector('main h1');
   await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()}))});
   console.log(width,route,await page.evaluate(()=>document.documentElement.scrollWidth));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   if(route==='product'){
    for(const [i,view] of ['baseline','menu','learning','competition','menu'].entries()){
     await page.locator('.pc-module-list button').nth(i).click();
     await page.waitForSelector('.pc-module-preview img[src*="app-en-'+view+'"]');
     assert.equal(await page.locator('.pc-module-preview .pc-phone').getAttribute('data-entry'),({1:'training',4:'recovery'})[i]??null);
    }
    const tabs=page.locator('.pc-hardware-tabs button');
    for(const [i,view] of ['prototype','contacts','circuit'].entries()){
     await tabs.nth(i).click();
     await page.waitForSelector('.hardware-shot img[src*="demo-'+view+'"]');
    }
    await page.click('.color-switch');
    await page.waitForSelector('.headband-config');
    await page.click('.color-switch');
    await page.waitForSelector('.hardware-shot');
   }
   if(route==='experience'){
    await page.click('.segmented button:last-child');
    await page.fill('[name=Name]','Test');
    await page.fill('[name=Contact]','test@example.org');
    const downloaded=page.waitForEvent('download');
    await page.click('button[type=submit]');
    assert.equal((await downloaded).suggestedFilename(),'neurox-trial-enquiry.txt');
   }
  }
  await page.waitForTimeout(800);
  await page.screenshot({path:'/tmp/home'+width+'.jpg'});
  if(width===390){
   await page.click('.menu-button');
   await page.waitForSelector('.nav-links.is-open');
   await page.keyboard.press('Escape');
  }
  for(const n of [0,1,2]){
   await page.click('.pin'+n);
   await page.click('.annotation button');
  }
  if(await page.locator('.actions button').count()){
   await page.click('.actions button');
   await page.click('.step-track button:nth-child(3)');
   await page.click('.demo-choices button:last-child');
   await page.click('.demo-bottom button');
   await page.waitForSelector('.signal-bad');
   await page.keyboard.press('Escape');
  }
  await page.click('.actions a:first-child');
  await page.waitForURL('**/product');
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close()}
