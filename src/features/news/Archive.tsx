import type {OpenPanel} from '../../components/Panel'
import {art} from '../../lib/site'
import {news,type NewsItem} from './data'

export function openArticle(open:OpenPanel,n:NewsItem,fromArchive=false) {
  open({title:n.title,cover:art(n.image+'.jpg'),meta:<><time>{n.date}</time>{n.category}</>,
    body:<div className="article"><p className="article-lede">{n.summary}</p><p>{n.detail}</p>
      {fromArchive && <button className="text-link" onClick={()=>openArchive(open)}>Ко всем новостям</button>}</div>})
}

export function openArchive(open:OpenPanel) {
  open({title:'Все новости',wide:true,body:<>
    <p className="archive-sub">Хроника острова и сообщества: экспедиции, события сервера и лучшие кадры.</p>
    <ul className="archive">{news.map(n=><li key={n.title}>
      <button onClick={()=>openArticle(open,n,true)}>
        <span className="archive-img"><img src={art(n.image+'.jpg')} alt="" loading="lazy" width="1600" height="900"/></span>
        <span className="archive-meta"><time>{n.date}</time>{n.category}</span>
        <strong>{n.title}</strong>
        <span className="archive-text">{n.summary}</span>
      </button>
    </li>)}</ul>
  </>})
}
