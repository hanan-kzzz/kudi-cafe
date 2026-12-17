import {preview} from 'vite'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const server=await preview()
const b=await chromium.launch({channel:'chrome'})
try{
for(const width of [390,1440]){
 const p=await b.newPage({viewport:{width,height:844}})
 p.setDefaultTimeout(5000)
 p.on('pageerror',console.error)
 await p.goto(server.resolvedUrls.local[0])
 await p.waitForSelector('#loader',{state:'hidden'})
 console.log(width,await p.locator('main .more').evaluateAll(a=>a.map(x=>x.pathname)))
 await p.locator('a.more[href="/menu"]').click()
 assert.equal(await p.locator('.product').count(),18)
 assert.equal(await p.evaluate(()=>document.body.scrollWidth),width)
 for(const card of await p.locator('.product').all()){
 const name=await card.locator('strong').innerText()
 await card.click()
 await p.locator('dialog[open]').waitFor()
 assert.equal(await p.locator('#product-title').innerText(),name)
 await p.locator('dialog img').evaluate(img=>img.decode())
 await p.locator('.close').click()
 }
 await p.locator('.filters').getByText('Coffee',{exact:true}).click()
 assert.deepEqual(await p.locator('.product strong').allTextContents().then(names=>names.map(n=>n.trim())),['Cappuccino','Filter coffee','Espresso'])
 await p.locator('.filters').getByText('All',{exact:true}).click()
 assert.equal(await p.locator('.product').count(),18)
 console.log('passed',width)
 await p.close()
}
}finally{await b.close();server.httpServer.close()}
