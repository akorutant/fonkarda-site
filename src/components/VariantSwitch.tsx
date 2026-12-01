// Переключатель для сравнения двух вариантов дизайна; убрать, когда выбор сделан.
export function VariantSwitch({current}:{current:'a'|'b'}) {
  return <nav className="variant-switch" aria-label="Вариант дизайна">
    <a href="?v=a" aria-current={current==='a'?'page':undefined}>Вариант A</a>
    <a href="?v=b" aria-current={current==='b'?'page':undefined}>Вариант B</a>
  </nav>
}
