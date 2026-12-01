import {useState} from 'react'
import {Crown,Leaf,Users,Activity} from 'lucide-react'
import {server} from '../components/Hero'
import {DISCORD_INVITE,art} from '../lib/site'
import {DiscordIcon} from '../components/DiscordIcon'
import {Panel,type PanelContent} from '../components/Panel'
import {Footer} from '../components/Footer'
import {Steps} from '../components/Steps'
import {NewsCarousel} from '../features/news/Carousel'
import {openArchive} from '../features/news/Archive'
import {players} from '../features/players/data'
import {PlayerCard} from '../features/players/PlayerCard'
import {JungleCanopy,Tuft} from './Jungle'
import '../dashboard.css'

export default function DashboardApp() {
  const [panel,setPanel]=useState<PanelContent|null>(null)
  const podium=players.slice(0,3)
  return <div className="vb">
    <a className="skip" href="#main">Перейти к содержимому</a>
    <img className="vb-photo" src={art('flight.jpg')} alt="" width="1600" height="899" fetchPriority="high"/>
    <JungleCanopy/>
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
          <Tuft className="tuft-news"/>
          <div className="vb-head"><h2 id="vb-news-title"><Leaf aria-hidden="true"/>Новости острова</h2>
            <button className="vb-more" onClick={()=>openArchive(setPanel)}>Все новости</button></div>
          <NewsCarousel open={setPanel} blocked={!!panel}/>
        </section>

        <section className="vb-panel vb-online" aria-labelledby="vb-online-title">
          <Tuft className="tuft-online"/>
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

      <div className="understory">
        <img className="us-vines" src={art('jungle/vines.svg')} alt="" aria-hidden="true" width="1600" height="620" loading="lazy"/>
        <img className="us-palms" src={art('jungle/front-right.svg')} alt="" aria-hidden="true" width="700" height="1000" loading="lazy"/>
        <Steps/>
      </div>
    </main>
    <Footer/>
    {panel && <Panel content={panel} close={()=>setPanel(null)}/>}
  </div>
}
