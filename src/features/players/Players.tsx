import type {OpenPanel} from '../../components/Panel'
import {players} from './data'
import {PlayerCard} from './PlayerCard'

export function Players({open}:{open:OpenPanel}) {
  const top=Math.max(...players.map(p=>p.hours))
  return <section id="players" className="section players" aria-labelledby="players-title">
    <div className="players-head">
      <h2 id="players-title">Кто чаще всех в стае</h2>
      <p>Часы в голосовых каналах Discord за последние 7 дней.</p>
    </div>
    <ol className="board">
      {players.map((p,i)=><li key={p.name} className={i===0?'leader':undefined}>
        <button onClick={()=>open({title:p.name,profile:true,body:<div className="mini"><PlayerCard player={p} rank={i+1}/></div>})}>
          <span className="board-rank">{i+1}</span>
          <span className="board-avatar" style={{background:p.tint}} aria-hidden="true">{p.name[0]}</span>
          <span className="board-name"><strong>{p.name}</strong><small>{p.role}</small></span>
          <span className="board-bar" aria-hidden="true"><i style={{width:`${p.hours/top*100}%`}}/></span>
          <span className="board-hours">{p.hours} ч</span>
        </button>
      </li>)}
    </ol>
  </section>
}
