import {useState} from 'react'
import {ArrowRight,Crown,Leaf,Users,Activity} from 'lucide-react'
import {server} from '../components/Hero'
import {DISCORD_INVITE,art} from '../lib/site'
import {DiscordIcon} from '../components/DiscordIcon'
import {Panel,type PanelContent,type OpenPanel} from '../components/Panel'
import {Steps} from '../components/Steps'
import {news} from '../features/news/data'
import {players} from '../features/players/data'
import {PlayerCard} from '../features/players/PlayerCard'
import '../dashboard.css'

type Item=typeof news[number]
function read(open:OpenPanel,n:Item) {
  open({title:n.title,body:<><img className="panel-photo" src={art(n.image+'.jpg')} alt=""/><p>{n.summary} {n.detail}</p></>})
}

export default function DashboardApp() {
  const [panel,setPanel]=useState<PanelContent|null>(null)
  const [lead,...rest]=news
  const podium=players.slice(0,3)
  return <div className="vb">
    <a className="skip" href="#main">Перейти к содержимому</a>
    <img className="vb-photo" src={art('flight.jpg')} alt="" width="1600" height="899" fetchPriority="high"/>
    <header className="vb-bar">
      <a className="brand" href="#top"><img src={art('fonkarda-icon.png')} width="40" height="40" alt=""/>Fonkarda</a>
      <nav aria-label="Разделы"><a href="#top" aria-current="page">Главная</a><a href="#news">Новости</a><a href="#players">Игроки</a><a href="#start">Как начать</a></nav>
      <a className="vb-discord" href={DISCORD_INVITE} target="_blank" rel="noopener noreferrer"><DiscordIcon/>Наш Discord</a>
    </header>

    <main id="main">
      <section id="top" className="vb-hero" aria-labelledby="vb-title">
        <p className="hero-kicker">Сообщество Beasts of Bermuda</p>
        <h1 id="vb-title">Fonkarda</h1>
        <p className="vb-lede">Русскоязычная стая для тех, кто выживает на острове вместе. Собираемся в Discord, ходим в миграции и делимся кадрами с охоты.</p>
        <div className="hero-actions">
          <a className="btn btn-amber" href={DISCORD_INVITE} target="_blank" rel="noopener noreferrer"><DiscordIcon/>Вступить в Discord</a>
          <a className="btn btn-quiet" href="#start">Как начать играть</a>
        </div>
      </section>

      <div className="vb-grid">
        <section id="news" className="vb-panel vb-news" aria-labelledby="vb-news-title">
          <div className="vb-head"><h2 id="vb-news-title"><Leaf aria-hidden="true"/>Новости острова</h2>
            <button className="vb-more" onClick={()=>setPanel({title:'Все новости',body:news.map(n=><article key={n.title}><h3>{n.title}</h3><p>{n.date}. {n.summary}</p></article>)})}>Все новости</button></div>
          <article className="vb-lead">
            <img src={art(lead.image+'.jpg')} alt="Стая спинозавров на скале у воды" width="1600" height="900"/>
            <div>
              <p className="news-meta"><time>{lead.date}</time>{lead.category}</p>
              <h3>{lead.title}</h3>
              <p className="vb-muted">{lead.summary}</p>
              <button className="text-link" onClick={()=>read(setPanel,lead)}>Читать полностью</button>
            </div>
          </article>
          <ul className="vb-minor">
            {rest.map(n=><li key={n.title}><button onClick={()=>read(setPanel,n)}>
              <img src={art(n.image+'.jpg')} alt="" width="160" height="90"/>
              <span><time>{n.date}</time><strong>{n.title}</strong><span className="vb-muted">{n.summary}</span></span>
              <ArrowRight className="vb-go" aria-hidden="true"/>
            </button></li>)}
          </ul>
        </section>

        <section className="vb-panel vb-online" aria-labelledby="vb-online-title">
          <div className="vb-head"><h2 id="vb-online-title">Онлайн сервера</h2><p className="vb-chip"><span className="pulse" aria-hidden="true"/>Сервер в сети</p></div>
          <dl className="vb-stats">
            <div><dt><Users aria-hidden="true"/>Игроков на острове</dt><dd><strong>{server.online}</strong> из {server.slots}</dd>
              <meter min={0} max={server.slots} value={server.online} className="status-meter" aria-label={`Заполненность: ${server.online} из ${server.slots}`}/></div>
            <div><dt><Activity aria-hidden="true"/>Пик за сутки</dt><dd><strong>{server.peak}</strong> игроков</dd></div>
          </dl>
        </section>

        <section id="players" className="vb-panel vb-top" aria-labelledby="vb-top-title">
          <div className="vb-head"><h2 id="vb-top-title"><Crown aria-hidden="true"/>Самые активные</h2>
            <button className="vb-more" onClick={()=>setPanel({title:'Рейтинг за неделю',body:<ol className="vb-rank-list">{players.map(p=><li key={p.name}><span>{p.name}</span><span>{p.hours} ч</span></li>)}</ol>})}>Весь рейтинг</button></div>
          <ol className="vb-podium">
            {podium.map((p,i)=><li key={p.name} className={i===0?'first':undefined}><button onClick={()=>setPanel({title:p.name,profile:true,body:<div className="mini"><PlayerCard player={p} rank={i+1}/></div>})}>
              <span className="vb-place">{i+1}</span>
              <span className="board-avatar" style={{background:p.tint}} aria-hidden="true">{p.name[0]}</span>
              <strong>{p.name}</strong><small>{p.role}</small>
              <span className="vb-hours"><b>{p.hours}</b> ч в голосовых</span>
            </button></li>)}
          </ol>
          <p className="vb-note">Часы в голосовых каналах Discord за 7 дней.</p>
        </section>
      </div>

      <Steps/>
    </main>
    <footer className="footer">
      <img className="footer-roots" src={art('roots.png')} alt="" width="1500" height="500"/>
      <div className="footer-row">
        <p><strong>Fonkarda</strong> — фанатское сообщество, не связанное с разработчиками Beasts of Bermuda.</p>
        <p>Цифры онлайна и рейтинга на этой странице пока демонстрационные.</p>
      </div>
    </footer>
    {panel && <Panel content={panel} close={()=>setPanel(null)}/>}
  </div>
}
