import {preview} from 'vite'
import {chromium} from 'playwright'
const server=await preview()
const b=await chromium.launch({channel:'chrome'})
for(const width of [1440,390]){
const p=await b.newPage({viewport:{width,height:850}})
p.on('pageerror',console.error)
await p.goto(server.resolvedUrls.local[0])
await p.waitForTimeout(750)
await p.screenshot({path:width+'.jpg'})
await p.mouse.wheel(0,1300)
await p.waitForTimeout(1500)
await p.screenshot({path:'pour'+width+'.jpg'})
await p.waitForTimeout(1400); await p.locator('#menu').scrollIntoViewIfNeeded();await p.waitForTimeout(750);await p.getByText('Coffee',{exact:true}).click({timeout:4000})
await p.waitForTimeout(500);console.log(await p.locator('h3').innerText(),await p.evaluate(()=>document.body.scrollWidth))
}
await b.close();process.exit()
