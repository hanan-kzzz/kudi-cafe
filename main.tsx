/// <reference types="vite/client" />
import React,{useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/noto-serif-malayalam/malayalam-400.css'
import data from './menu.json'
import './style.css'
gsap.registerPlugin(ScrollTrigger)
const routes:Record<string,string>={'/':'Home','/story':'Our Story','/menu':'Menu','/space':'Space','/visit':'Visit Us'}
function currentPage(){
 const path=location.pathname.replace(/\/$/,'')||'/'
 return routes[path]?path:'/'
}
const logo=<img className="logo" alt="KUDI" src="/logo.webp"/>
const cup=<svg className="cup" viewBox="0 0 80 90" aria-hidden="true"><path className="steam" d="M32 31q6-7 0-13t2-12m9 23q6-6 1-11t1-10m8 24q5-5 1-10"/><path d="M19 39q19-5 42 0l-6 39q-14 5-30 0zM19 39q18 6 42 0M21 48q18 4 38 0M27 50l4 25m4-24 2 25m7-25-1 25m10-26-4 25M8 80q31 8 64 0"/></svg>
const links=<><a href="tel:+918921558418">+91 8921558418</a><a href="https://www.instagram.com/kudi.cafe/">@kudi.cafe ↗</a></>
function App(){
 const [i,set]=useState(0),[,name,desc,price,,photo]=data.items[i]
 const [page,setPage]=useState(currentPage)
 const home=page==='/'
 const nav=<nav>{Object.entries(routes).map(([path,label])=><a key={path} href={path} aria-current={page===path?'page':undefined}>{label}</a>)}</nav>
 useEffect(()=>{
   function sync(){setOpen(false);setPage(currentPage())}
   function navigate(e:MouseEvent){
     if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
     const a=(e.target as Element).closest('a')
     if(!a||a.origin!==location.origin||a.hash||!routes[a.pathname])return
     e.preventDefault()
     if(a.pathname===currentPage()){window.scrollTo(0,0);return}
     history.pushState(null,'',a.pathname)
     sync()
   }
   window.addEventListener('popstate',sync)
   document.addEventListener('click',navigate)
   return ()=>{window.removeEventListener('popstate',sync);document.removeEventListener('click',navigate)}
 },[])
 React.useLayoutEffect(()=>{
   document.title=(home?'':routes[page]+' · ')+'KUDI Café — Alanallur, Kerala'
   window.scrollTo(0,0)
   if(!home){document.querySelector<HTMLElement>('main')?.focus({preventScroll:true});return}
   const context=gsap.context(()=>start())
   return ()=>context.revert()
 },[page])
 const [open,setOpen]=useState(false)
 const toggle=React.useRef<HTMLButtonElement>(null)
 useEffect(()=>{
   if(!open)return
   const desktop=matchMedia('(min-width:761px)')
   function close(){setOpen(false)}
   function outside(e:Event){if(!toggle.current?.parentElement?.contains(e.target as Node))close()}
   function escape(e:KeyboardEvent){if(e.key==='Escape'){close();toggle.current?.focus()}}
   desktop.addEventListener('change',close)
   document.addEventListener('pointerdown',outside)
   document.addEventListener('focusin',outside)
   document.addEventListener('keydown',escape)
   return ()=>{
     desktop.removeEventListener('change',close)
     document.removeEventListener('pointerdown',outside)
     document.removeEventListener('focusin',outside)
     document.removeEventListener('keydown',escape)
   }
 },[open])
 return <>
 {home&&<div id="loader">{cup}<div>{[...'KUDI'].map((l,j)=><span key={l} style={{animationDelay:j*.08+'s'}}>{l}</span>)}</div></div>}
 <header className={home?"":"inner"} onClick={e=>{if((e.target as Element).closest('a'))setOpen(false)}}>
   <a href="/">{logo}</a>
   <button ref={toggle} className="nav-toggle" aria-expanded={open} aria-controls="primary" onClick={()=>setOpen(!open)}>
     {open?'Close':'Menu'}
     <svg width="20" height="20" aria-hidden="true" stroke="currentColor" strokeWidth="1.5"><path d={open?'M4 4L16 16M16 4L4 16':'M1 6H19M1 14H19'}/></svg>
   </button>
   {React.cloneElement(nav,{id:'primary'})}
 </header>
 <main key={page} tabIndex={-1} className={home?"":"page"} id="top">
 {home&&<div id="hero">
 <h1>{logo}</h1>
 <div className="intro"><em>Sip Our Soul.</em><small>Coffee. Food. Community.</small></div>
 <div className="local">{cup}<div lang="ml">ഒരു ചായ ആയാലോ?</div></div>
 <a className="scroll" href="#story">↓　Scroll to explore</a>
 <canvas width="1254" height="1254" aria-label="Kerala chai master pulling tea"/>
 {['Every cup has a story.','Made with patience.','Poured with love.','Sip Our Soul.'].map(t=><em key={t} className="scene">{t}</em>)}
 <img className="finish" src="/0.webp" alt="Fresh chai"/>
 </div>}
 {(home||page==='/story')&&<section id="story"><img loading="lazy" width="412" height="412" src="/6.webp" alt="Sunlit wooden tables"/><article><small>Our story　 /　 Alanallur, Kerala</small><h2>More than <em>a cup.</em></h2><p>In the heart of Alanallur, KUDI is a space for slow mornings, long conversations and little moments of happiness. Come for the coffee, discover a book and stay for the company.</p>{home&&<a className="more" href="/story">Read our story →</a>}
 <svg className="ink" viewBox="0 0 330 85"><path d="M5 23h34l-5 49H11zM7 32h30M16 17q-6-7 1-12M65 35h49v35H65q-10-5 0-11h45M65 47h45M65 35l-4 12 4 12M135 36h43q0 30-21 30t-22-30M178 39c23-7 13 22-3 17M130 70h58M210 17h32v38h-32zM210 55v21m32-21v21m-25-53v24m9-24v24m9-24v24M267 76l46-65m-34 48q-22-12-10-29 12 9 10 29 14-20 35-13-9 17-35 13m16-22q-14-19 1-31l-1 31q9-17 30-15-10 17-30 15"/></svg></article></section>}
 {page==='/menu'&&<Catalogue/>}
 {home&&<section id="menu"><article><small>Sample menu · Prices pending</small><h2>Menu</h2>{data.items.map(([cat],j)=>data.items.findIndex(row=>row[0]===cat)===j&&<button key={cat} aria-pressed={i===j} onClick={()=>set(j)}>{cat}</button>)}</article>
 <article key={i} aria-live="polite"><img loading="lazy" width="412" height="412" src={photo!} alt={name!}/><h3>{name} {price!=null?'₹'+price:''}</h3>{desc}<a className="more" href="/menu">View full menu →</a></article></section>}
 {(home||page==='/space')&&<div id="space">{home&&<a className="more" href="/space">Explore the space →</a>}<small>The space　 /　 Illustrative imagery</small><h2>Find your <em>corner.</em></h2><div className="track">{[6,7,0,4,8].map((j,k)=><img loading="lazy" key={j} src={'/'+j+'.webp'} alt={['Interior','Reading chair','Tea','Fritters','Evening'][k]}/>)}</div></div>}
 {(home||page==='/story')&&<div id="books">{cup}<div className="book"><i/><i/></div><h2>A cup. A book. <em>A moment.</em></h2></div>}
 {(home||page==='/visit')&&<section id="visit"><h2>Let’s have <em>a chai.</em></h2><article>Hospital Junction, Alanallur,<br/>Palakkad, Kerala 678601, India<p>{data.hours||'Call for opening hours'}</p>{links}<a href="https://www.google.com/maps/dir/?api=1&destination=KUDI+Cafe+Hospital+Junction+Alanallur+Kerala+678601">Get directions ↗</a>{home&&<a className="more" href="/visit">Plan your visit →</a>}</article></section>}
 </main><footer>{nav}{cup}{links}{logo}Coffee • Food • Community　 <em>Sip Our Soul.</em></footer><ContactBar/></>
}
let firstFrame:HTMLImageElement|undefined
function start(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const c=document.querySelector('canvas')!,ctx=c.getContext('2d')!
 const frames=new Map<number,HTMLImageElement>(),mobile=innerWidth<=760
 const folder=mobile?'/compact/':'/frames/'
 if(firstFrame?.getAttribute('src')===folder+'0.webp')frames.set(0,firstFrame)
 let target=0,p=0
 const size=mobile?540:900
 c.width=c.height=size
 ctx.scale(size/1254,size/1254)
 function draw(idx:number){
 ctx.clearRect(0,0,1254,1254);ctx.drawImage(frames.get(idx)!,0,0,1254,1254)
 const t=idx/119,f=Math.min(1,Math.max(0,(t-.46)/.4))
 if(f){
 ctx.save();ctx.beginPath();ctx.moveTo(1096,820);ctx.lineTo(1190,820);ctx.lineTo(1160,938);ctx.lineTo(1108,938);ctx.clip()
 ctx.globalAlpha=.74;ctx.fillStyle='#b85814';ctx.fillRect(1090,938-f*111,110,120)
 ctx.fillStyle='#ffe0aa';ctx.beginPath();ctx.ellipse(1142,938-f*111,50,8,0,0,7);ctx.fill();ctx.restore()
 }
 if(t>.36&&t<.88){
 const end=Math.min(1,(t-.36)*10),from=Math.max(0,(t-.82)/.06)
 for(const [width,color] of [[16,'#73300f'],[12,'#d78033'],[4,'#ffd18c']] as const){
 ctx.beginPath();ctx.lineCap='round';ctx.strokeStyle=color;ctx.lineWidth=width
 for(let j=0;j<=100;j++){
 const u=from+(end-from)*j/100
 ctx.lineTo(400+742*u,253+190*u+371*u*u+Math.sin(25*u-60*p)*2-(width===4?3:0))
 }ctx.stroke()}
 if(end===1)for(let j=0;j<7;j++){const u=(p*19+j*.17)%1;ctx.fillStyle='#d78132';ctx.beginPath();ctx.arc(1142+(j-3)*15*u,814-130*u*(1-u),4*(1-u),0,7);ctx.fill()}
 }
 if(t>.24)for(let j=0;j<3;j++){
 ctx.beginPath();ctx.strokeStyle='#fff9e4aa';ctx.lineWidth=4
 for(let y=0;y<100;y++)ctx.lineTo(1118+j*21+9*Math.sin(y*.08+j+p*50),802-y)
 ctx.stroke()}
 }
 let disposed=false
 const pending=new Set<number>(),failed=new Set<number>()
 const radius=reduced?0:mobile?5:9
 let last=-1
 function updateFrames(){
   if(disposed)return
   for(const n of frames.keys())if(Math.abs(n-target)>radius)frames.delete(n)
   let nearest=-1
   for(const n of frames.keys()){
     if(nearest<0||Math.abs(n-target)<Math.abs(nearest-target))nearest=n
   }
   if(nearest>=0&&nearest!==last){
     last=nearest
     draw(nearest)
     document.querySelector('#loader')?.setAttribute('style','display:none')
   }
   for(let d=0;d<=(target===0?0:radius);d++){
     for(const n of [target+d,target-d]){
       if(pending.size>=4)return
       if(n<0||n>=120||frames.has(n)||pending.has(n)||failed.has(n))continue
       pending.add(n)
       const im=new Image()
       im.decoding='async'
       im.onload=async()=>{
         if(disposed)return
         try{await im.decode()}catch{/* A loaded frame can still be drawn directly. */}
         if(disposed)return
         pending.delete(n)
         if(n===0)firstFrame=im
         frames.set(n,im)
         updateFrames()
       }
       im.onerror=()=>{if(disposed)return;pending.delete(n);failed.add(n);document.querySelector('#loader')?.setAttribute('style','display:none');updateFrames()}
       im.src=folder+n+'.webp'
     }
   }
 }
 updateFrames()
 if(reduced)return ()=>{disposed=true}
 const lenis=matchMedia('(pointer: coarse)').matches?null:new Lenis({anchors:true,autoRaf:true,lerp:.16})
 lenis?.on('scroll',ScrollTrigger.update)
 const state={v:0}
 const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#hero',pin:true,start:'top top',end:'+=320%',scrub:.18}})
 tl.to(state,{v:1,duration:7,onUpdate(){p=state.v;const next=Math.round(p*119);if(next!==target){target=next;updateFrames()}}},0)
 .to('h1,.intro,.local,.scroll',{opacity:0,y:-35,duration:1},0)
 .to(c,{scale:mobile?1.025:1.08,duration:5},0).to(c,{scale:1.75,x:'-55%',y:'-20%',opacity:0,duration:2},5)
 .to('#hero',{backgroundColor:'#241a14',duration:1.5},4.7)
 .to('.finish',{opacity:1,scale:1,duration:1.6},6)
 document.querySelectorAll('.scene').forEach((el,j)=>{
 const time=[1,3,5.7,7.6][j]
 tl.fromTo(el,{opacity:0,y:25},{opacity:1,y:0,duration:.55},time)
 if(j<3)tl.to(el,{opacity:0,duration:.45},time+1.25)
 })
 const track=document.querySelector<HTMLElement>('.track')!
 gsap.to(track,{x:()=>innerWidth-track.scrollWidth-innerWidth*.14,ease:'none',scrollTrigger:{trigger:'#space',pin:true,scrub:true,invalidateOnRefresh:true,end:()=>'+='+track.scrollWidth}})
 gsap.from('.ink path',{strokeDasharray:1200,strokeDashoffset:1200,scrollTrigger:{trigger:'.ink',scrub:true,start:'top 95%',end:'top 45%'}})
 gsap.from('.book i',{rotationY:88,scrollTrigger:{trigger:'#books',scrub:true,start:'top bottom',end:'center center'}})
 if(document.fonts.status==='loading')document.fonts.ready.then(()=>{if(!disposed)ScrollTrigger.refresh()})
 return ()=>{disposed=true;lenis?.destroy()}
}
createRoot(document.getElementById('root')!).render(<App/>)

function Catalogue(){
 const [filter,select]=useState('All')
 const [index,show]=useState(0)
 const dialog=React.useRef<HTMLDialogElement>(null)
 const categories=['All',...new Set(data.items.map(row=>String(row[0])))]
 const products=data.items.map(([category,name,description,price,detail,image],id)=>({category,name,description,price,detail,image,id}))
 const visible=products.filter(item=>filter==='All'||item.category===filter)
 const product=products[index]
 return <section id="menu" className="catalogue">
   <small>Sample menu · Prices pending</small>
   <h2>Our <em>menu</em></h2>
   <div className="filters" role="group" aria-label="Filter by category">
     {categories.map(cat=><button key={cat} aria-pressed={filter===cat} onClick={()=>select(cat)}>{cat}</button>)}
   </div>
   <div className="products" aria-live="polite">
     {visible.map((item,order)=><button className="product" key={filter+'-'+item.id} style={{animationDelay:Math.min(order,5)*38+'ms'}} aria-haspopup="dialog" onClick={()=>{show(item.id)
         const panel=dialog.current!
         panel.showModal()
         panel.scrollTop=0}}>
       <span className="product-photo"><img width="412" height="412" loading="lazy" src={item.image!} alt=""/></span>
       <strong>{item.name} {item.price!=null?'₹'+item.price:''}</strong>
       <span>{item.description}</span><u>View details ↗</u>
     </button>)}
   </div>
   <dialog ref={dialog} aria-labelledby="product-title" onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
     <div className="detail">
       <button className="close" aria-label="Close details" onClick={()=>dialog.current?.close()}>×</button>
       <img src={product.image!} alt={String(product.name)}/>
       <div><small>{product.category} · Sample menu</small>
       <h3 id="product-title">{product.name}</h3>
       <p>{product.description}</p><p>{product.detail}</p>
       <strong>{product.price==null?'Price pending':'₹'+product.price}</strong></div>
     </div>
   </dialog>
 </section>
}

function ContactBar(){
 const handset="M6 3H4a2 2 0 0 0-2 2c0 9 8 17 17 17a2 2 0 0 0 2-2v-2.5a1.5 1.5 0 0 0-1-1.4l-4-1.4a1.5 1.5 0 0 0-1.6.4l-1.5 1.6a16 16 0 0 1-5.6-5.6l1.6-1.5a1.5 1.5 0 0 0 .4-1.6L7.9 4A2 2 0 0 0 6 3Z"
 return <aside className="contact-bar" aria-label="Contact KUDI Café">
   <a href="https://wa.me/918921558418" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="WhatsApp">
     <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.6 17.3A10 10 0 1 1 7 20.65L2 22Z"/><path d={handset} transform="translate(6 5.5) scale(.52)" fill="currentColor"/></svg>
   </a>
   <a href="tel:+918921558418" aria-label="Call KUDI Café" title="Call KUDI Café">
     <svg viewBox="0 0 24 24" aria-hidden="true"><path d={handset}/></svg>
   </a>
   <a href="https://www.instagram.com/kudi.cafe/" target="_blank" rel="noopener noreferrer" aria-label="KUDI Café on Instagram" title="Instagram">
     <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.6"/><circle cx="17.7" cy="6.4" r="1.2" fill="currentColor" stroke="none"/></svg>
   </a>
 </aside>
}
