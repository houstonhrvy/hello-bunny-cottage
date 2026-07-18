import { useCallback, useRef, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Diary from './components/Diary.jsx'
import Awards from './components/Awards.jsx'
import Faq from './components/Faq.jsx'
import Footer from './components/Footer.jsx'
import Petals from './components/Petals.jsx'
import { Bow } from './components/Decor.jsx'

const pages = {
  home: Home,
  about: About,
  projects: Projects,
  diary: Diary,
  awards: Awards,
  faq: Faq,
}

function App() {
  const [page, setPage] = useState('home')
  const [covering, setCovering] = useState(false)
  const busy = useRef(false)

  // Bumababa muna ang lace curtain bago magpalit ng pahina,
  // saka aangat ulit — parang pagbukas ng maliit na entablado.
  const navigate = useCallback(
    (next) => {
      if (next === page || busy.current) return
      busy.current = true
      setCovering(true)
      setTimeout(() => {
        setPage(next)
        window.scrollTo({ top: 0, behavior: 'instant' })
      }, 520)
      setTimeout(() => {
        setCovering(false)
        busy.current = false
      }, 900)
    },
    [page]
  )

  const Current = pages[page]

  return (
    <div className="garden">
      <Petals />
      <div className="frame">
        <span className="lace lace-top" aria-hidden="true" />
        <span className="lace lace-bottom" aria-hidden="true" />
        <span className="lace lace-left" aria-hidden="true" />
        <span className="lace lace-right" aria-hidden="true" />
        <Bow size={52} className="frame-bow frame-bow-left" />
        <Bow size={52} className="frame-bow frame-bow-right" />

        <div className="frame-inner">
          <Navbar page={page} onNavigate={navigate} />
          <main className="page-view" key={page}>
            <Current onNavigate={navigate} />
          </main>
          <Footer />
        </div>
      </div>

      <div className={`stage-curtain ${covering ? 'stage-curtain-down' : ''}`} aria-hidden="true">
        <div className="stage-curtain-edge" />
      </div>
    </div>
  )
}

export default App
