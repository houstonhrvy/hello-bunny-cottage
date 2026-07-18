import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Cottage from './components/Cottage.jsx'
import Awards from './components/Awards.jsx'
import Faq from './components/Faq.jsx'
import Footer from './components/Footer.jsx'
import { PicketFence } from './components/Decor.jsx'

function App() {
  return (
    <div className="page">
      <Navbar />
      <main>
        <Hero />
        <PicketFence className="section-fence" />
        <About />
        <Projects />
        <Cottage />
        <Awards />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}

export default App
