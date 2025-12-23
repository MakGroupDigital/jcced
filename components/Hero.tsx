
import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Dynamic Background Elements */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-blue-400 rounded-full blur-[140px] opacity-20 animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-[#CE1021] rounded-full blur-[160px] opacity-10 animate-pulse delay-700"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-[#F7D031] rounded-full animate-ping"></span>
            <span className="text-[#007FFF] font-bold text-xs uppercase tracking-widest">Digital Renaissance 2.0</span>
          </div>
          
          <h1 className="font-display text-5xl md:text-7xl font-black text-slate-900 leading-tight mb-8">
            Propulser la <br />
            <span className="text-gradient">Jeunesse Congolaise</span> <br />
            vers le futur.
          </h1>
          
          <p className="text-slate-500 text-lg md:text-xl max-w-xl mb-10 leading-relaxed mx-auto lg:mx-0">
            La JCCED-RDC est l'accélérateur institutionnel de l'entrepreneuriat en République Démocratique du Congo. Nous transformons le potentiel en impact économique.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <button className="w-full sm:w-auto bg-[#007FFF] text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-xl shadow-blue-500/30 hover:bg-[#0047AB] transition-all transform hover:-translate-y-1">
              Explorer l'écosystème
            </button>
            <button className="w-full sm:w-auto glass border border-slate-200 text-slate-700 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white transition-all">
              Nos projets
            </button>
          </div>
        </div>

        <div className="relative hidden lg:block">
          {/* Hero 3D Abstract Glass Element */}
          <div className="relative w-full aspect-square">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-transparent rounded-[3rem] transform rotate-6 border border-white/50 shadow-2xl"></div>
            <div className="absolute inset-0 glass rounded-[3rem] transform -rotate-3 border border-white/50 flex items-center justify-center p-12 shadow-2xl">
              <div className="w-full h-full relative">
                {/* Floating Cards Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#F7D031] rounded-2xl opacity-10 animate-bounce"></div>
                <div className="absolute bottom-10 left-0 glass-dark p-6 rounded-2xl shadow-2xl transform hover:scale-105 transition-all cursor-pointer">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="w-10 h-10 rounded-full bg-blue-500"></div>
                    <div>
                      <div className="h-2 w-20 bg-white/20 rounded"></div>
                      <div className="h-2 w-12 bg-white/10 rounded mt-2"></div>
                    </div>
                  </div>
                  <div className="h-1 w-full bg-white/5 rounded mt-4"></div>
                  <div className="h-1 w-2/3 bg-white/5 rounded mt-2"></div>
                </div>
                {/* High quality portrait placeholder */}
                <picture>
                  <source srcSet="https://picsum.photos/seed/congo/800/1000.webp" type="image/webp" />
                  <img 
                    src="https://picsum.photos/seed/congo/800/1000" 
                    alt="DRC Entrepreneur"
                    className="w-full h-full object-cover rounded-2xl mix-blend-overlay opacity-80"
                    loading="lazy"
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent rounded-2xl"></div>
                <div className="absolute bottom-8 left-8 text-white">
                  <p className="text-sm font-bold opacity-70 mb-1">MEMBER SPOTLIGHT</p>
                  <h3 className="text-2xl font-black">Sarah Mutombo</h3>
                  <p className="text-sm">CEO, Innovate Congo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Scroll to Explore</span>
        <div className="w-6 h-10 border-2 border-slate-300 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-slate-400 rounded-full animate-bounce"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
