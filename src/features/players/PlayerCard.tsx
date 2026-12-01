import {art} from '../../lib/site'
import type {Player} from './data'
export function PlayerCard({player:p,rank}:{player:Player;rank:number}) {
  return <><img className="banner" src={art(p.image+'.jpg')} alt=""/>
    <span className="portrait" style={{background:p.tint}}>{p.name[0]}<i className={p.away?'away':''}/></span>
    <p className="card-handle">@{p.name.toLowerCase()}, {p.away?'отошёл':'в сети'}</p>
    <p className="card-role">{p.role}</p>
    <p className="card-metric"><span>Место в рейтинге: {rank}</span><span>{p.hours} ч в голосовых</span></p></>
}
