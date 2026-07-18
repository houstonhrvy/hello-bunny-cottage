import { useState } from 'react'
import { useCollection } from '../useCollection.js'
import { Heart } from './Decor.jsx'

export default function Faq() {
  const faqs = useCollection('faqs')
  const [open, setOpen] = useState(0)

  return (
    <section className="section" id="faq">
      <h2 className="section-title">
        <Heart size={26} /> Tea-Time Questions
      </h2>
      <p className="section-blurb">Pour yourself a cup — here are some cozy answers. 🫖</p>
      <div className="faq-list">
        {faqs.map((f, i) => {
          const isOpen = open === i
          return (
            <div key={f.question} className={`faq-item ${isOpen ? 'faq-open' : ''}`}>
              <button
                type="button"
                className="faq-question"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span>{f.question}</span>
                <span className="faq-icon">{isOpen ? '🌸' : '🌷'}</span>
              </button>
              {isOpen && <p className="faq-answer">{f.answer}</p>}
            </div>
          )
        })}
      </div>
    </section>
  )
}
