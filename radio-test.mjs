import {preview} from 'vite'
import {chromium} from 'playwright'
const server=await preview()
for(const width of [1440,390]){
 const b=await chromium.launch({channel:'chrome',args:['--autoplay-policy='+(width===390?'user-gesture-required':'no-user-gesture-required')]})
 try{
 const p=await b.newPage({hasTouch:width<760,viewport:{width,height:844}})
 p.setDefaultTimeout(18000)
 p.on('pageerror',console.error);await p.goto(server.resolvedUrls.local[0])
 await p.waitForSelector('#loader',{state:'hidden'})
  console.log(await p.evaluate(()=>[document.body.scrollWidth,document.querySelector('header nav').innerText,performance.getEntriesByType('resource').filter(r=>/compact|frames/.test(r.name)).length]))
 const radio=p.locator('.sound')
 await p.waitForTimeout(500)
 console.log(width,'auto',await radio.getAttribute('aria-pressed'))
 console.log(await p.locator('audio').evaluate(a=>[a.paused,a.currentTime,a.readyState,a.error?.message]));await p.mouse.click(12,180)
 await p.waitForFunction(()=>document.querySelector('audio').currentTime>.1)
 await p.screenshot({path:'radio'+width+'.png',clip:{x:width-160,y:740,width:160,height:104}})
 await radio.click()
 console.log(await p.locator('audio').evaluate(a=>[a.paused,a.currentTime,a.readyState,a.error?.message]));await p.mouse.click(12,180)
 await p.waitForTimeout(250)
 console.log('paused',await p.locator('audio').evaluate(a=>a.paused))
 await radio.click()
 await p.waitForSelector('.sound[aria-pressed=true]')
 for(const path of ['menu','story','space','visit','']){
 await p.locator('header nav a[href="/'+path+'"]').click()
 await p.waitForSelector('#'+(path||'hero'))
 if(path==='menu')console.log(await p.locator('#menu').evaluate(el=>getComputedStyle(el).animationName));if(path==='menu')await p.getByText('Coffee',{exact:true}).click()
 console.log(path,await p.locator('audio').evaluate(a=>a.currentTime))
 }
 }finally{await b.close()}
}
server.httpServer.close()


