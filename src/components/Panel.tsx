import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

export interface PanelContent {
  title: string
  body: ReactNode
  /** Картинка во всю ширину над заголовком */
  cover?: string
  /** Строка над заголовком: дата, рубрика */
  meta?: ReactNode
  profile?: boolean
  wide?: boolean
}
export type OpenPanel = (content: PanelContent) => void

export function Panel({ content, close }: { content: PanelContent; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { ref.current?.showModal() }, [])
  // Новое содержимое в том же окне (из архива в статью) начинаем с начала
  useEffect(() => { ref.current?.scrollTo({ top: 0 }) }, [content])
  const kind = [content.profile && 'dossier', content.wide && 'wide', content.cover && 'has-cover'].filter(Boolean).join(' ')
  return <dialog ref={ref} onClose={close} aria-labelledby="panel-title" className={kind}>
    <form method="dialog" className="panel-close"><button type="submit" aria-label="Закрыть"><X /></button></form>
    {content.cover && <img className="panel-cover" src={content.cover} alt="" />}
    <div className="panel-body">
      {content.meta && <p className="panel-meta">{content.meta}</p>}
      <h2 id="panel-title">{content.title}</h2>
      {content.body}
    </div>
  </dialog>
}
