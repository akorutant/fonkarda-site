import {Crown} from 'lucide-react'
import {useState} from 'react'
import type {OpenPanel} from '../../components/Panel'
import {players} from './data'
import {PlayerCard} from './PlayerCard'

export function Players({open,blocked}:{open:OpenPanel;blocked:boolean}) {
  const [paused,setPaused]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
  return <section id="players" className="players glass">
    <div className="head"><h2><Crown/>Активные игроки</h2><button onClick={()=>open({title:"Рейтинг за неделю",body:<ol>{players.map((p,i)=><li key={p.name}>#{i+1}　{p.name} · {p.hours} ч</li>)}</ol>})}>Весь рейтинг ↗</button></div><p>По времени в голосовых каналах Discord за неделю</p>
    <div className="ranking"><div className="ribbon" style={{animationPlayState:paused||blocked?'paused':'running'}}>
    {[0,1].map(copy=><div className="rank-group" key={copy} aria-hidden={copy===1}>{players.map((p,i)=>
      <button className="mini" key={p.name} tabIndex={copy===1?-1:0} onClick={()=>open({title:p.name,profile:true,body:<div className="mini"><PlayerCard player={p} rank={i+1}/></div>})}>
        <PlayerCard player={p} rank={i+1}/></button>)}</div>)}</div></div>
    <button onClick={()=>setPaused(!paused)}>{paused?'Продолжить прокрутку':'Приостановить прокрутку'}</button></section>
}
