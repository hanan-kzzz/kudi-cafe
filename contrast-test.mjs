import {preview} from 'vite'
import {chromium} from 'playwright'
const server=await preview()
const b=await chromium.launch({channel:'chrome'})
try{
for(const width of [1440,390]){
 const p=await b.newPage({viewport:{width,height:820}})
 await p.goto(server.resolvedUrls.local[0])
 for(const back of [false,true]){
 if(back){await p.click('header nav a[href="/menu"]');await p.click('header nav a[href="/"]')}
 await p.waitForTimeout(550)
 const opacity=await p.locator('#hero h1,#hero .intro').evaluateAll(nodes=>nodes.map(n=>getComputedStyle(n).opacity))
 console.log(width,back,opacity)
 if(opacity.join()!=='1,1')throw Error('Dim hero')
 }
 await p.close()
}
}finally{await b.close();server.httpServer.close()}
