import type {Player} from './data'
export function PlayerCard({player:p,rank}:{player:Player;rank:number}) {
  return <><img className="banner" src={'/art/'+p.image+'.jpg'} alt=""/>
    <span className="portrait" style={{background:p.tint}}>{p.name[0]}<i className={p.away?'away':''}/></span>
    <strong>{p.name}</strong><small>@{p.name.toLowerCase()} · {p.away?'Отошёл':'В сети'}</small>
    <span className="role">{p.role}</span><span className="metric"><b>#{rank}</b><span>{p.hours} ч в голосовых</span></span></>
}
