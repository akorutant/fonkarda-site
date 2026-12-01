import {DISCORD_INVITE} from '../lib/site'

export function Steps() {
  return <section id="start" className="section steps" aria-labelledby="start-title">
    <h2 id="start-title">Как попасть на остров</h2>
    <ol className="step-list">
      <li><h3>Установите игру</h3><p>Beasts of Bermuda продаётся в Steam. Подойдёт любая версия, которая сейчас доступна в магазине.</p></li>
      <li><h3>Вступите в Discord</h3><p>Там правила сервера, анонсы миграций и голосовые каналы, где ищут стаю.</p>
        <a className="text-link" href={DISCORD_INVITE} target="_blank" rel="noopener noreferrer">Открыть приглашение</a></li>
      <li><h3>Найдите сервер</h3><p>В списке серверов введите Fonkarda в поиск, выберите вид и появитесь у берега. Новичков встречает проводник.</p></li>
    </ol>
  </section>
}
