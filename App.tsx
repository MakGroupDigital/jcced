import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Branches from './components/Branches';
import MemberPortal from './components/MemberPortal';
import News from './components/News';
import Footer from './components/Footer';
import GenAIAssistant from './components/GenAIAssistant';
import NotFound from './components/NotFound';
import BackToTop from './components/BackToTop';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import CookieBanner from './components/CookieBanner';

// Pages
import HelpCenter from './components/pages/HelpCenter';
import Opportunities from './components/pages/Opportunities';
import Press from './components/pages/Press';
import AnnualReports from './components/pages/AnnualReports';
import FAQPage from './components/pages/FAQPage';
import Missions from './components/pages/Missions';
import Governance from './components/pages/Governance';
import JoinUs from './components/pages/JoinUs';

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
      <Routes>
        <Route path="/" element={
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
        } />
        <Route path="/aide" element={<HelpCenter />} />
        <Route path="/opportunites" element={<Opportunities />} />
        <Route path="/presse" element={<Press />} />
        <Route path="/rapports" element={<AnnualReports />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/missions" element={<Missions />} />
        <Route path="/gouvernance" element={<Governance />} />
        <Route path="/rejoindre" element={<JoinUs />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Testimonials />
      <FAQ />
      <Footer />
      <BackToTop />
      <CookieBanner />
      <GenAIAssistant />
    </div>
  );
};

export default App;
