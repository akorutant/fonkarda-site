// Генератор растительности для сайта: вайи папоротника, пальмовые листья, лианы и подлесок.
// Запуск: node scripts/foliage.mjs — перезаписывает SVG в public/art/jungle/.
// Всё детерминировано (свой генератор случайных чисел), поэтому файлы не меняются без правки параметров.
import {mkdirSync,writeFileSync} from 'node:fs'

const OUT=new URL('../public/art/jungle/',import.meta.url)
mkdirSync(OUT,{recursive:true})

function rng(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
const f=n=>Math.round(n*10)/10
const rad=d=>d*Math.PI/180

/** Ось листа: точки от основания к кончику, кончик никнет под тяжестью. */
function spine(x,y,angle,len,droop,steps){
  const pts=[];let a=rad(angle)
  for(let i=0;i<=steps;i++){
    pts.push({x,y,a})
    const t=i/steps
    // поворот к низу (90°) тем сильнее, чем дальше от основания
    const down=Math.PI/2
    const diff=Math.atan2(Math.sin(down-a),Math.cos(down-a)) // кратчайший поворот вниз, без спиралей
    a+=diff*droop*t*0.09
    x+=Math.cos(a)*len/steps;y+=Math.sin(a)*len/steps
  }
  return pts
}

/** Лист-пёрышко: заострённая линза от основания к кончику с изгибом. */
function blade(x,y,a,len,w,bend){
  const tx=x+Math.cos(a)*len,ty=y+Math.sin(a)*len
  const nx=-Math.sin(a),ny=Math.cos(a)
  const mx=x+Math.cos(a)*len*0.45,my=y+Math.sin(a)*len*0.45+bend*len
  return `M${f(x)} ${f(y)}Q${f(mx+nx*w)} ${f(my+ny*w)} ${f(tx)} ${f(ty+bend*len*0.6)}Q${f(mx-nx*w)} ${f(my-ny*w)} ${f(x)} ${f(y)}Z`
}

/** Вайя папоротника или пальмовый лист. kind: 'fern' — частые короткие перья, 'palm' — длинные поникшие. */
function frond(r,{x,y,angle,len,droop=1,kind='fern',width=1}){
  const steps=kind==='fern'?34:22
  const pts=spine(x,y,angle,len,droop,steps)
  let d=''
  // черешок
  d+=pts.map((p,i)=>(i?'L':'M')+f(p.x)+' '+f(p.y)).join('')
  const parts=[]
  for(let i=2;i<pts.length;i++){
    const t=i/pts.length,p=pts[i]
    const size=Math.pow(Math.sin(Math.PI*Math.min(1,t*1.05)),kind==='fern'?0.8:0.5)*(1-t*0.25)
    for(const side of[-1,1]){
      const spread=kind==='fern'?rad(62+r()*10):rad(38+r()*14)
      const a=p.a+side*spread
      const l=len*(kind==='fern'?0.2:0.42)*size*(0.85+r()*0.3)
      const w=l*(kind==='fern'?0.16:0.07)*width
      const bend=kind==='fern'?0.06:0.28+r()*0.12
      parts.push(blade(p.x,p.y,a,l,w,bend))
    }
  }
  return {stem:d,leaves:parts.join('')}
}

/** Лиана: свисающая волнистая линия с сердцевидными листьями. */
function vine(r,{x,top,len,sway}){
  let d=`M${f(x)} ${f(top)}`,leaves=''
  const n=Math.round(len/22)
  let px=x,py=top
  for(let i=1;i<=n;i++){
    const t=i/n
    const nx=x+Math.sin(t*Math.PI*(1.1+r()*0.2)+sway)*14*t+(r()-0.5)*2
    const ny=top+len*t
    d+=`L${f(nx)} ${f(ny)}`
    if(t>0.06 && r()<0.8){
      const side=i%2===0?1:-1,s=16+r()*12*(1-t*0.3)
      const a=rad(90+side*(50+r()*25))
      leaves+=heart(nx,ny,a,s)
    }
    px=nx;py=ny
  }
  leaves+=heart(px,py,rad(90),18)
  return {stem:d,leaves}
}
function heart(x,y,a,s){
  const c=Math.cos(a),si=Math.sin(a)
  const P=(u,v)=>`${f(x+c*u-si*v)} ${f(y+si*u+c*v)}`
  return `M${P(0,0)}C${P(s*0.2,-s*0.9)} ${P(s*1.3,-s*0.7)} ${P(s*1.6,0)}C${P(s*1.3,s*0.7)} ${P(s*0.2,s*0.9)} ${P(0,0)}Z`
}

/** Широкий лист (филодендрон/банан) с прожилкой. */
function broad(r,{x,y,angle,len,width=0.42}){
  const a=rad(angle),c=Math.cos(a),s=Math.sin(a)
  const P=(u,v)=>`${f(x+c*u-s*v)} ${f(y+s*u+c*v)}`
  const w=len*width
  const leaf=`M${P(0,0)}C${P(len*0.2,-w*1.1)} ${P(len*0.85,-w*0.7)} ${P(len,0)}C${P(len*0.85,w*0.7)} ${P(len*0.2,w*1.1)} ${P(0,0)}Z`
  // светлая прожилка и боковые жилки
  let vein=`M${P(0,0)}Q${P(len*0.5,w*0.08)} ${P(len*0.97,0)}`
  for(let i=1;i<7;i++){const u=len*i/8;vein+=`M${P(u,0)}L${P(u+len*0.1,-w*0.62*Math.sin(Math.PI*i/8))}M${P(u,0)}L${P(u+len*0.1,w*0.62*Math.sin(Math.PI*i/8))}`}
  return {leaf,vein}
}

const gradients=`<defs>
<linearGradient id="g-front" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0a1d17"/><stop offset="1" stop-color="#14352a"/></linearGradient>
<linearGradient id="g-mid" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#153a2e"/><stop offset=".6" stop-color="#245a3f"/><stop offset="1" stop-color="#3d7448"/></linearGradient>
<linearGradient id="g-back" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b3f3a"/><stop offset="1" stop-color="#10302b"/></linearGradient>
<linearGradient id="g-lit" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1f4a35"/><stop offset=".7" stop-color="#4b7d45"/><stop offset="1" stop-color="#8aa556"/></linearGradient>
</defs>`
const svg=(w,h,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${gradients}${body}</svg>\n`
const draw=(fr,fill,stem='#0c2018',sw=2.4)=>`<path d="${fr.stem}" fill="none" stroke="${stem}" stroke-width="${sw}" stroke-linecap="round"/><path d="${fr.leaves}" fill="${fill}"/>`

// 1. Лианы, свисающие с верхнего края страницы
{
  const r=rng(7),W=1600,H=620;let body=''
  // слева только у самого края, чтобы не закрывать заголовок; основная завеса справа над фото
  const xs=[18,62,1130,1215,1290,1370,1440,1510,1580]
  xs.forEach((x,i)=>{
    const len=200+r()*(i%3===0?400:240)
    const v=vine(r,{x,top:-10,len,sway:r()*6})
    const fill=i%2?'url(#g-mid)':'url(#g-lit)'
    body+=`<g class="v v${i%3}"><path d="${v.stem}" fill="none" stroke="#3a3f26" stroke-width="${f(3+r()*2)}" stroke-linecap="round"/><path d="${v.leaves}" fill="${fill}"/></g>`
  })
  writeFileSync(new URL('vines.svg',OUT),svg(W,H,body))
}

// 2. Передний план, левый нижний угол: тёмные пальмовые листья и широкие листья
{
  const r=rng(21),W=900,H=900;let body=''
  const b1=broad(r,{x:-40,y:900,angle:-58,len:520,width:0.36})
  const b2=broad(r,{x:120,y:960,angle:-82,len:430,width:0.4})
  body+=`<path d="${b1.leaf}" fill="url(#g-front)"/><path d="${b1.vein}" stroke="#1d4535" stroke-width="3" fill="none"/>`
  for(const o of[{x:-60,y:760,angle:-30,len:720},{x:-80,y:900,angle:-12,len:820},{x:0,y:940,angle:-55,len:640}])
    body+=draw(frond(r,{...o,kind:'palm',droop:1.2,width:1.3}),'url(#g-front)','#081812',4)
  body+=`<path d="${b2.leaf}" fill="#0b1f19"/><path d="${b2.vein}" stroke="#1a3d30" stroke-width="3" fill="none"/>`
  writeFileSync(new URL('front-left.svg',OUT),svg(W,H,body))
}

// 3. Передний план, правый край: свисающие пальмовые листья
{
  const r=rng(33),W=700,H=1000;let body=''
  for(const o of[{x:720,y:-40,angle:150,len:620},{x:740,y:120,angle:170,len:700},{x:720,y:-60,angle:120,len:560},{x:760,y:330,angle:190,len:520}])
    body+=draw(frond(r,{...o,kind:'palm',droop:1.4,width:1.2}),'url(#g-front)','#081812',4)
  writeFileSync(new URL('front-right.svg',OUT),svg(W,H,body))
}

// 4. Кустик папоротника для углов панелей
{
  const r=rng(48),W=420,H=300;let body=''
  for(const o of[{angle:-150,len:230,fill:'url(#g-mid)'},{angle:-120,len:260,fill:'url(#g-lit)'},{angle:-95,len:200,fill:'url(#g-mid)'},{angle:-60,len:250,fill:'url(#g-lit)'},{angle:-30,len:210,fill:'url(#g-mid)'},{angle:-170,len:180,fill:'url(#g-lit)'}])
    body+=draw(frond(r,{x:210,y:300,angle:o.angle,len:o.len,droop:0.9,kind:'fern'}),o.fill,'#26402a',2.2)
  writeFileSync(new URL('fern-tuft.svg',OUT),svg(W,H,body))
}

// 5. Подлесок для низа страницы: три плана с туманом между ними
{
  const r=rng(90),W=1600,H=520;let body=''
  const layer=(count,yBase,len,fill,stem,kind,fog)=>{
    let s=''
    for(let i=0;i<count;i++){
      const x=(i+r()*0.8)*W/count
      const n=kind==='fern'?4:3
      for(let k=0;k<n;k++){
        const angle=-90+(k-(n-1)/2)*(kind==='fern'?34:28)+(r()-0.5)*20
        s+=draw(frond(r,{x,y:yBase+r()*20,angle,len:len*(0.7+r()*0.5),droop:kind==='fern'?1.1:1.5,kind,width:kind==='palm'?1.2:1}),fill,stem,kind==='fern'?2:3)
      }
    }
    if(fog) s+=`<rect x="0" y="0" width="${W}" height="${H}" fill="url(#fog)"/>`
    return s
  }
  body+=`<defs><linearGradient id="fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#061719" stop-opacity="0"/><stop offset=".45" stop-color="#0b2724" stop-opacity=".25"/><stop offset="1" stop-color="#0b2724" stop-opacity=".9"/></linearGradient></defs>`
  body+=layer(8,H+30,480,'url(#g-back)','#13302a','palm',true)
  body+=layer(12,H+30,330,'url(#g-mid)','#1d3a27','fern',true)
  body+=layer(9,H+40,380,'url(#g-front)','#081812','palm',false)
  writeFileSync(new URL('undergrowth.svg',OUT),svg(W,H,body))
}
console.log('foliage written to',OUT.pathname)
