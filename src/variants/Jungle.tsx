import {useEffect,useRef} from 'react'
import {art} from '../lib/site'

/**
 * Заросли вокруг обложки: лианы с верхнего края, папоротник в правом углу,
 * пальмовые листья переднего плана справа. Слои сдвигаются при прокрутке с разной
 * скоростью (переменная --sy), поэтому кажется, что листья ближе к зрителю, чем фото.
 */
export function JungleCanopy() {
  const ref=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    let frame=0
    const paint=()=>{frame=0;ref.current?.style.setProperty('--sy',reduced.matches?'0':String(Math.min(scrollY,1200)))}
    const queue=()=>{if(!frame) frame=requestAnimationFrame(paint)}
    paint()
    addEventListener('scroll',queue,{passive:true})
    reduced.addEventListener('change',queue)
    return ()=>{removeEventListener('scroll',queue);reduced.removeEventListener('change',queue);cancelAnimationFrame(frame)}
  },[])
  return <div ref={ref} className="canopy" aria-hidden="true">
    <div className="rays"/>
    <img className="canopy-vines" src={art('jungle/vines.svg')} alt="" width="1600" height="620"/>
    <img className="canopy-fern" src={art('fern.png')} alt="" width="1000" height="667"/>
    <img className="canopy-palms" src={art('jungle/front-right.svg')} alt="" width="700" height="1000"/>
  </div>
}

/** Кустик папоротника, выросший на краю панели. */
export function Tuft({className}:{className:string}) {
  return <img className={'tuft '+className} src={art('jungle/fern-tuft.svg')} alt="" aria-hidden="true" width="420" height="300" loading="lazy"/>
}
