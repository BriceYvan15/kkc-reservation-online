import React from 'react';
import About from './src/components/About';
import Contact from './src/components/Contact';
import Download from './src/components/Download';
import Features from './src/components/Features';
import Footer from './src/components/Footer';
import Header from './src/components/Header';
import Hero from './src/components/Hero';
import Legal from './src/components/Legal';
import Privacy from './src/components/Privacy';

const App: React.FC = () => {
  const path = typeof window !== 'undefined'
    ? (window.location.pathname.replace(/\/+$/, '') || '/')
    : '/';

  if (path === '/confidentialite') {
    return (
      <div className="min-h-screen flex flex-col overflow-x-hidden">
        <Header />
        <main className="pt-28">
          <Privacy />
        </main>
        <Footer />
      </div>
    );
  }

  if (path === '/mentions-legales') {
    return (
      <div className="min-h-screen flex flex-col overflow-x-hidden">
        <Header />
        <main className="pt-28">
          <Legal />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Header />
      <main>
        <section id="accueil">
          <Hero />
        </section>
        <section id="services">
          <Features />
        </section>
        <section id="tracking">
          <About />
        </section>
        <section id="telechargement">
          <Download />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
