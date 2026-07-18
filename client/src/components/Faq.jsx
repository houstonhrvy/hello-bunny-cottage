import { useState } from 'react'
import { useCollection } from '../useCollection.js'
import { Rose, RoseVine, Teacup } from './Decor.jsx'

export default function Faq() {
  const faqs = useCollection('faqs')
  const [open, setOpen] = useState(0)

  return (
    <section className="section">
      <p className="script-line reveal">pour yourself a cup, stay awhile</p>
      <h2 className="section-title reveal reveal-1">Tea-Time Questions</h2>
      <RoseVine className="divider reveal reveal-1" />

      <div className="faq-heading-icon reveal reveal-1">
        <Teacup size={40} />
      </div>

      <div className="faq-list">
        {faqs.map((f, i) => {
          const isOpen = open === i
          return (
            <div
              key={f.question}
              className={`faq-item reveal reveal-${Math.min(i + 2, 5)} ${isOpen ? 'faq-open' : ''}`}
            >
              <button
                type="button"
                className="faq-question"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span>{f.question}</span>
                <Rose size={20} className={`faq-rose ${isOpen ? 'faq-rose-open' : ''}`} />
              </button>
              <div className={`faq-answer-wrap ${isOpen ? 'faq-answer-open' : ''}`}>
                <p className="faq-answer">{f.answer}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
