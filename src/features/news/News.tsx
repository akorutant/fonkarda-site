import {art} from '../../lib/site'
import type {OpenPanel} from '../../components/Panel'
import {news} from './data'
import {openArticle} from './Archive'

export function News({open}: {open:OpenPanel}) {
  const [lead,...rest]=news
  return <section id="news" className="section news" aria-labelledby="news-title">
    <h2 id="news-title">Новости острова</h2>
    <div className="news-grid">
      <article className="news-lead">
        <img src={art(lead.image+'.jpg')} alt="" width="1600" height="900"/>
        <div className="news-lead-body">
          <p className="news-meta"><time>{lead.date}</time>{lead.category}</p>
          <h3>{lead.title}</h3>
          <p>{lead.summary}</p>
          <button className="text-link" onClick={()=>openArticle(open,lead)}>Читать полностью</button>
        </div>
      </article>
      <ol className="chronicle" aria-label="Предыдущие новости">
        {rest.slice(0,2).map(n=><li key={n.title}>
          <time>{n.date}</time>
          <button onClick={()=>openArticle(open,n)}><img src={art(n.image+'.jpg')} alt="" width="160" height="90"/>
            <span><strong>{n.title}</strong><span>{n.summary}</span></span></button>
        </li>)}
      </ol>
    </div>
  </section>
}
