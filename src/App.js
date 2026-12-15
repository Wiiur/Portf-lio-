import { useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Lab from './components/Lab';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useReveal from './hooks/useReveal';
import useMagnetic from './hooks/useMagnetic';

function App() {
  const rootRef = useRef(null);
  useReveal(rootRef);
  useMagnetic(rootRef);

  return (
    <div ref={rootRef}>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Lab />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
