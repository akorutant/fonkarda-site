import {useState} from 'react'
import {ArrowUpRight,Gamepad2,Server,Users,Activity} from 'lucide-react'
import {Hero,openDiscord,openServer} from './components/Hero'
import {Foliage} from './components/Foliage'
import {Panel,type PanelContent} from './components/Panel'
import {News} from './features/news/News'
import {Players} from './features/players/Players'

export default function App() {
  const [panel,setPanel]=useState<PanelContent|null>(null)
  return <div className="island"><Foliage/>
    <header className="glass"><a className="brand" href="#world"><img src="/art/fonkarda-icon.png" width="44" height="44" alt=""/> Fonkarda</a>
    <nav aria-label="Навигация"><a href="#world">Главная</a><button onClick={()=>openServer(setPanel)}>Сервер</button><a href="#news">Новости</a><a href="#players">Игроки</a></nav>
    <button className="discord" onClick={()=>openDiscord(setPanel)}><Gamepad2/>Наш Discord <ArrowUpRight/></button></header>
    <main><Hero open={setPanel}/><div className="dashboard">
      <section className="status glass"><div className="head"><h2><Server/>Онлайн сервера</h2><small>Демо</small></div>
        <div className="stats"><div><Users/><strong>64 <small>/ 100</small></strong><span>Игроков онлайн</span></div>
        <div><Activity/><strong>87</strong><span>Пик за сутки</span></div></div></section>
      <News open={setPanel} blocked={!!panel}/>
      <Players open={setPanel} blocked={!!panel}/></div></main>
    <footer>Fonkarda · Демонстрационный макет сообщества</footer>
    {panel && <Panel content={panel} close={()=>setPanel(null)}/>}</div>
}
