
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Branches from './components/Branches';
import MemberPortal from './components/MemberPortal';
import News from './components/News';
import Footer from './components/Footer';
import GenAIAssistant from './components/GenAIAssistant';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-blue-100">
      <Navbar scrolled={scrolled} />
      
      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="impact" className="py-24 bg-white">
          <Stats />
        </section>

        <section id="ecosystem" className="py-24 bg-slate-50">
          <Branches />
        </section>

        <section id="portal" className="py-24 relative overflow-hidden bg-white">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2 opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-100 rounded-full blur-[120px] -z-10 -translate-x-1/2 translate-y-1/2 opacity-30"></div>
          <MemberPortal />
        </section>

        <section id="news" className="py-24 bg-slate-50">
          <News />
        </section>
      </main>

      <Footer />
      
      {/* Floating GenAI Assistant */}
      <GenAIAssistant />
    </div>
  );
};

export default App;
