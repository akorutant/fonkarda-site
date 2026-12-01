import {useEffect,useRef,useState,type KeyboardEvent,type PointerEvent} from 'react'
import {ChevronLeft,ChevronRight,Pause,Play} from 'lucide-react'
import type {OpenPanel} from '../../components/Panel'
import {art} from '../../lib/site'
import {news} from './data'
import {openArticle} from './Archive'

const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Новости острова: кадр открывается «шторкой» в сторону листания, фото медленно
 * приближается, текст поднимается следом. Таймер — это анимация полоски прогресса:
 * когда она дошла до конца, включается следующая новость, а пауза просто
 * останавливает анимацию.
 */
export function NewsCarousel({open,blocked}:{open:OpenPanel;blocked:boolean}) {
  const n=news.length
  const [index,setIndex]=useState(0)
  const [prev,setPrev]=useState<number|null>(null)
  const [dir,setDir]=useState<1|-1>(1)
  const [paused,setPaused]=useState(reducedMotion)
  const [hold,setHold]=useState(false)
  const swipe=useRef<number|null>(null)
  const slides=useRef<(HTMLElement|null)[]>([])
  const first=useRef(true)

  // Шторка открывает новый кадр в сторону листания. Через Web Animations, а не CSS-переход,
  // чтобы она срабатывала и при возврате на только что показанный слайд.
  useEffect(()=>{
    if(first.current){first.current=false;return}
    if(reducedMotion()) return
    slides.current[index]?.animate(
      [{clipPath:dir>0?'inset(0 0 0 100%)':'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],
      {duration:1150,easing:'cubic-bezier(.77,0,.18,1)'})
  },[index,dir])
  const running=!paused && !hold && !blocked

  function go(target:number,direction?:1|-1) {
    const next=(target+n)%n
    if(next===index) return
    setDir(direction ?? (next>index?1:-1))
    setPrev(index)
    setIndex(next)
  }
  function onKey(e:KeyboardEvent) {
    if(e.key==='ArrowRight'){e.preventDefault();go(index+1,1)}
    if(e.key==='ArrowLeft'){e.preventDefault();go(index-1,-1)}
  }
  function onUp(e:PointerEvent) {
    if(swipe.current===null) return
    const dx=e.clientX-swipe.current
    swipe.current=null
    if(Math.abs(dx)>50) go(index+(dx<0?1:-1),dx<0?1:-1)
  }

  return <div className="carousel" role="region" aria-roledescription="карусель" aria-label="Новости острова" onKeyDown={onKey}
    onFocus={()=>setHold(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget)) setHold(false)}}>
    <div className="stage" aria-live={running?'off':'polite'}
      onPointerEnter={e=>{if(e.pointerType==='mouse') setHold(true)}} onPointerLeave={e=>{if(e.pointerType==='mouse') setHold(false); swipe.current=null}}
      onPointerDown={e=>{swipe.current=e.clientX}} onPointerUp={onUp}>
      {news.map((item,i)=>{
        const state=i===index?' is-active':i===prev?' is-prev':''
        return <article key={item.title} ref={el=>{slides.current[i]=el}} className={'slide'+state} aria-roledescription="слайд" aria-label={`${i+1} из ${n}`} aria-hidden={i!==index} inert={i!==index}>
          <img src={art(item.image+'.jpg')} alt="" width="1600" height="900" draggable={false} loading={i<2?'eager':'lazy'}/>
          <div className="slide-copy">
            <p className="news-meta"><time>{item.date}</time>{item.category}</p>
            <h3>{item.title}</h3>
            <p className="slide-text">{item.summary}</p>
            <button className="text-link" onClick={()=>openArticle(open,item)}>Читать полностью</button>
          </div>
        </article>
      })}
      <div className="stage-nav">
        <button aria-label="Предыдущая новость" onClick={()=>go(index-1,-1)}><ChevronLeft/></button>
        <button aria-label="Следующая новость" onClick={()=>go(index+1,1)}><ChevronRight/></button>
      </div>
    </div>
    <div className="dashes">
      <button className="dash-toggle" onClick={()=>setPaused(!paused)} aria-label={paused?'Включить автопрокрутку':'Остановить автопрокрутку'}>{paused?<Play/>:<Pause/>}</button>
      <ol>{news.map((item,i)=><li key={item.title}>
        <button className={i<index?'seen':undefined} aria-current={i===index?'true':undefined} aria-label={`${i+1}. ${item.title}`} onClick={()=>go(i)}>
          {i===index && <i key={index} style={{animationPlayState:running?'running':'paused'}} onAnimationEnd={()=>go(index+1,1)}/>}
        </button>
      </li>)}</ol>
      <span className="dash-count" aria-hidden="true">{index+1} / {n}</span>
    </div>
  </div>
}
