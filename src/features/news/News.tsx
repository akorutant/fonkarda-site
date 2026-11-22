import {Leaf} from 'lucide-react'
import {useEffect,useState} from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import type {OpenPanel} from '../../components/Panel'
import {news} from './data'

export function News({open, blocked}: {open:OpenPanel; blocked:boolean}) {
  const [rail,api]=useEmblaCarousel({loop:true,align:'start',duration:36,breakpoints:{'(prefers-reduced-motion: reduce)':{duration:0}}})
  const [active,setActive]=useState(0)
  const [paused,setPaused]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(()=>{
    if(!api) return
    const select=()=>setActive(api.selectedScrollSnap())
    api.on('select',select)
    return ()=>{api.off('select',select)}
  },[api])
  useEffect(()=>{
    if(!api || paused || blocked) return
    const timer=setInterval(()=>{if(!document.hidden) api.scrollNext()},6500)
    return ()=>clearInterval(timer)
  },[api,paused,blocked,active])
  return <section className="news glass" id="news">
    <div className="head"><h2><Leaf/>Новости острова</h2><button onClick={()=>open({title:'Все новости',body:news.map(n=><article key={n.title}><h3>{n.title}</h3><p>{n.summary} {n.detail}</p></article>)})}>Все новости ↗</button></div>
    <div className="viewport" ref={rail}><div className="track">{news.map(n=><article className="news-card" key={n.title}>
      <img src={'/art/'+n.image+'.jpg'} alt=""/><div><small>{n.date} · {n.category}</small><h3>{n.title}</h3><p>{n.summary}</p>
      <button onClick={()=>open({title:n.title,body:<p>{n.summary} {n.detail}</p>})}>Подробнее ↗</button></div></article>)}</div></div>
    <div className="news-picks">{[1,2].map(step=>{
      const index=(active+step)%news.length
      const item=news[index]
      return <button key={item.title} onClick={()=>api?.scrollTo(index)}><img src={'/art/'+item.image+'.jpg'} alt=""/><span><small>{item.date}</small><strong>{item.title}</strong></span><b aria-hidden="true">→</b></button>
    })}</div><div className="controls"><button aria-label="Предыдущая новость" onClick={()=>api?.scrollPrev()}>←</button>{active+1} / {news.length}
    <button aria-label="Следующая новость" onClick={()=>api?.scrollNext()}>→</button><button onClick={()=>setPaused(!paused)}>{paused?'Продолжить':'Пауза'}</button></div>
  </section>
}
