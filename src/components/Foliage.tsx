import {useEffect,useRef} from 'react'

export function Foliage() {
  const layer=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    const pointer=matchMedia('(hover: hover) and (pointer: fine)')
    let frame=0
    let sway=0
    function paint() {
      frame=0
      const travel=window.scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)
      layer.current?.style.setProperty('--drift', (reduced.matches?0:Math.min(1,travel)*24)+'px')
      layer.current?.style.setProperty('--sway', String(reduced.matches?0:sway))
    }
    function queue() { if (!frame) frame=requestAnimationFrame(paint) }
    function move(event:PointerEvent) {
      if (!pointer.matches || reduced.matches) return
      sway=2*event.clientX/innerWidth-1
      queue()
    }
    paint()
    window.addEventListener('pointermove',move,{passive:true})
    window.addEventListener('scroll',queue,{passive:true})
    reduced.addEventListener('change',queue)
    return ()=>{
      window.removeEventListener('pointermove',move)
      window.removeEventListener('scroll',queue)
      reduced.removeEventListener('change',queue)
      cancelAnimationFrame(frame)
    }
  },[])
  return <div ref={layer} className="foliage" aria-hidden="true">
    {['canopy','west','east','floor','trailing','undergrowth'].map(place=><i className={place} key={place}/>)}
  </div>
}
