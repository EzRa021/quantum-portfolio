import StatusBar from './components/StatusBar'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Project'
import TechVault from './components/TechVault'
import Methodology from './components/Methodology'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
        return (
                <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
                        <StatusBar />
                        <main style={{ paddingTop: 38 }}>
                                <Hero />
                                <Experience />
                                <Projects />
                                <TechVault />
                                <Methodology />
                                <Contact />
                        </main>
                        <Footer />
                </div>
        )
}
