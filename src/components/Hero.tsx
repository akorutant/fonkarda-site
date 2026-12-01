import {DISCORD_INVITE,art} from '../lib/site'
import {DiscordIcon} from './DiscordIcon'

export const server={online:64,slots:100,peak:87}

export function Hero() {
  return <section id="top" className="hero" aria-labelledby="hero-title">
    <img className="hero-photo" src={art('flight.jpg')} alt="Птерозавр летит над морем к острову на закате" width="1600" height="899" fetchPriority="high"/>
    <div className="hero-copy">
      <p className="hero-kicker">Сообщество Beasts of Bermuda</p>
      <h1 id="hero-title" className="wordmark">Fonkarda</h1>
      <div className="hero-foot">
      <p className="hero-lede">Русскоязычная стая для тех, кто выживает на острове вместе. Собираемся в Discord, ходим в миграции и делимся кадрами с охоты.</p>
      <div className="hero-actions">
        <a className="btn btn-amber" href={DISCORD_INVITE} target="_blank" rel="noopener noreferrer"><DiscordIcon/>Вступить в Discord</a>
        <a className="btn btn-quiet" href="#start">Как начать играть</a>
      </div>
      </div>
    </div>
    <dl className="hero-status" aria-label="Состояние игрового сервера">
      <div className="status-live"><dt className="sr-only">Статус</dt><dd><span className="pulse" aria-hidden="true"/>Сервер в сети</dd></div>
      <div><dt>Игроков на острове</dt><dd><strong>{server.online}</strong> из {server.slots}</dd></div>
      <div><dt>Пик за сутки</dt><dd><strong>{server.peak}</strong></dd></div>
      <meter className="status-meter" min={0} max={server.slots} value={server.online} aria-label={`Заполненность сервера: ${server.online} из ${server.slots}`}/>
    </dl>
  </section>
}
