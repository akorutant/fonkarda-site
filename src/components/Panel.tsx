import { useEffect, useRef, type ReactNode } from 'react'
import { Button } from './ui/button'

export interface PanelContent { title: string; body: ReactNode; profile?: boolean }
export type OpenPanel = (content: PanelContent) => void

export function Panel({ content, close }: { content: PanelContent; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { ref.current?.showModal() }, [])
  return <dialog ref={ref} onClose={close} aria-labelledby="panel-title" className={content.profile ? 'dossier' : ''}>
    <h2 id="panel-title">{content.title}</h2>{content.body}
    <form method="dialog"><Button variant="secondary" type="submit">Закрыть</Button></form>
  </dialog>
}
