import { runs, type ItemText } from '@/lib/itemText'

const Inline = ({ text }: { text: string }) => <>{runs(text).map((run, index) => (run.bold ? <strong key={index}>{run.text}</strong> : <span key={index}>{run.text}</span>))}</>

// An item's longer text, under what the page already shows: its subheads, paragraphs and steps.
export default function ItemTextBlock({ text, name }: { text: ItemText; name: string }) {
  return (
    <section aria-labelledby="in-detail-title" className="item-text">
      <h2 className="h3" id="in-detail-title">{name} in detail</h2>
      <div className="prose">
        {text.blocks.map((block, index) =>
          block.type === 'heading' ? <h3 key={index}>{block.text}</h3>
          : block.type === 'list' ? <ol key={index}>{block.items.map((item, i) => <li key={i}><Inline text={item} /></li>)}</ol>
          : <p key={index}><Inline text={block.text} /></p>)}
      </div>
    </section>
  )
}
