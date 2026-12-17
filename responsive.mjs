import {preview} from 'vite'
import {chromium} from 'playwright'
const server=await preview()
const b=await chromium.launch({channel:'chrome'})
try{
for(const [width,height] of [[390,844],[1440,900],[320,568],[768,1024],[844,390]]){
 const p=await b.newPage({viewport:{width,height},reducedMotion:width===320?'reduce':'no-preference'})
 p.setDefaultTimeout(6000)
 p.on('pageerror',console.error)
 await p.goto(server.resolvedUrls.local[0])
 await p.waitForSelector('#loader',{state:'hidden'})
 if(await p.locator('audio,.sound').count())throw Error('Unexpected audio player')
 await p.screenshot({path:'check'+width+'.jpg'})
 await p.mouse.wheel(0,height*1.5)
 await p.waitForTimeout(1800)
 await p.screenshot({path:'mid'+width+'.jpg'})
 await p.locator('#menu').scrollIntoViewIfNeeded()
 await p.waitForTimeout(500)
 await p.getByText('Coffee',{exact:true}).click()
 await p.getByText('Cappuccino',{exact:true}).waitFor()
 console.log(width,await p.evaluate(()=>document.body.scrollWidth))
 await p.close()
}
}finally{await b.close();server.httpServer.close()}


