import {art} from '../lib/site'

/** Низ страницы: подлесок с туманом, из которого «вырастает» подпись. */
export function Footer() {
  return <footer className="footer">
    <div className="footer-floor" aria-hidden="true">
      <img className="floor-plants" src={art('jungle/undergrowth.svg')} alt="" width="1600" height="520" loading="lazy"/>
      <img className="floor-corner" src={art('jungle/front-left.svg')} alt="" width="900" height="900" loading="lazy"/>
    </div>
    <div className="footer-row">
      <p><strong>Fonkarda</strong> — фанатское сообщество, не связанное с разработчиками Beasts of Bermuda.</p>
      <p>Цифры онлайна и рейтинга пока демонстрационные. Скриншоты игры — Sastrei Studios, страница Beasts of Bermuda в Steam.</p>
    </div>
  </footer>
}
