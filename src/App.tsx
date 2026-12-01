import {useState} from 'react'
import {Hero} from './components/Hero'
import {DISCORD_INVITE,art} from './lib/site'
import {DiscordIcon} from './components/DiscordIcon'
import {Panel,type PanelContent} from './components/Panel'
import {Steps} from './components/Steps'
import {News} from './features/news/News'
import {Players} from './features/players/Players'

const links=[['#news','Новости'],['#players','Игроки'],['#start','Как начать']]

export default function App() {
  const [panel,setPanel]=useState<PanelContent|null>(null)
  return <>
    <a className="skip" href="#main">Перейти к содержимому</a>
    <header className="topbar">
      <a className="brand" href="#top"><img src={art('fonkarda-icon.png')} width="40" height="40" alt=""/>Fonkarda</a>
      <nav aria-label="Разделы">{links.map(([href,label])=><a key={href} href={href}>{label}</a>)}</nav>
      <a className="topbar-discord" href={DISCORD_INVITE} target="_blank" rel="noopener noreferrer"><DiscordIcon/>Discord</a>
    </header>
    <main id="main">
      <Hero/>
      <News open={setPanel}/>
      <Players open={setPanel}/>
      <Steps/>
    </main>
    <footer className="footer">
      <img className="footer-roots" src={art('roots.png')} alt="" width="1500" height="500"/>
      <div className="footer-row">
        <p><strong>Fonkarda</strong> — фанатское сообщество, не связанное с разработчиками Beasts of Bermuda.</p>
        <p>Цифры онлайна и рейтинга пока демонстрационные. Скриншоты игры — Sastrei Studios, страница Beasts of Bermuda в Steam.</p>
      </div>
    </footer>
    {panel && <Panel content={panel} close={()=>setPanel(null)}/>}
  </>
}
