import React from 'react';
import './App.css';

// Importação dos Componentes
import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact'; // Você vai precisar criar este
import Footer from './components/Footer';   // Você vai precisar criar este
import Games from './components/Games';     // Importa o novo componente Games

function App() {
  return (
    <div className="App">
      {/* O Header fica fora do conteúdo principal */}
      <Header />

      {/* A tag <main> envolve todo o conteúdo 'miolo' do site */}
      <main>
        <Home />
        <About />
        <Projects />
        <Games />
        <Contact />
      </main>

      {/* O Footer fecha a página */}
      <Footer />
    </div>
  );
}

export default App;