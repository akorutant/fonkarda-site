import {Gamepad2, Play, ArrowUpRight} from 'lucide-react'
import type {OpenPanel} from './Panel'
export function openServer(open: OpenPanel) {
  open({title:'Игровой сервер',body:<p>Найдите Fonkarda в списке серверов Beasts of Bermuda. Подробности подключения уточняйте в Discord сообщества.</p>})
}
export function openDiscord(open: OpenPanel) {
  open({title:'Discord Fonkarda',body:<p>Голосовые встречи, новости и поиск компании для игры. Приглашение появится при подключении сервера.</p>})
}
export function Hero({open}: {open: OpenPanel}) {
  return <section id="world" className="hero"><div className="hero-copy">
    <span className="tag">Сообщество Beasts of Bermuda</span><h1>Fonkarda</h1>
    <p>Русскоязычное сообщество по игре Beasts of Bermuda. Присоединяйся к нашей стае, чтобы играть, общаться и быть в курсе жизни острова.</p>
    <div className="actions"><button className="primary" onClick={()=>openDiscord(open)}><Gamepad2/>Вступить в Discord <ArrowUpRight/></button>
    <button onClick={()=>openServer(open)}><Play/>Как начать играть</button></div>
  </div></section>
}
