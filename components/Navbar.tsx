
import React from 'react';
import { Menu, X, ChevronRight, Moon, Sun } from 'lucide-react';

interface NavbarProps {
  scrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [dark, setDark] = React.useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches);
  React.useEffect(() => {
    document.body.classList.toggle('dark', dark);
  }, [dark]);

  const navLinks = [
    { name: 'Écosystème', href: '#ecosystem' },
    { name: 'Impact', href: '#impact' },
    { name: 'Actualités', href: '#news' },
    { name: 'Membres', href: '#portal' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'py-4' : 'py-8'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`relative flex items-center justify-between px-6 py-4 rounded-2xl transition-all duration-500 ${scrolled ? 'glass shadow-lg' : ''}`}>
          <div className="flex items-center gap-2">
            <img src="/jcced.png" alt="JCCED Logo" style={{height:'100%', maxHeight:'64px', width:'auto', objectFit:'contain', display:'block', borderRadius:'12px'}} />
            <div className="hidden md:block">
              <span className="font-display font-bold text-xl tracking-tight text-slate-900">JCCED</span>
              <span className="ml-1 text-[#007FFF] font-bold text-xl">.RDC</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-slate-600 hover:text-[#007FFF] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button onClick={() => setDark(d => !d)} className="ml-4 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-yellow-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all" aria-label="Basculer mode sombre">
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className="bg-[#007FFF] text-white px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-[#0047AB] transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/20">
              Rejoindre
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-900">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`absolute top-full left-0 w-full glass-dark transition-all duration-300 md:hidden overflow-hidden ${isOpen ? 'max-h-screen py-10 opacity-100' : 'max-h-0 py-0 opacity-0'}`}>
        <div className="flex flex-col items-center gap-8 px-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-xl font-bold text-white/90"
            >
              {link.name}
            </a>
          ))}
          <button className="w-full bg-[#007FFF] text-white py-4 rounded-xl font-bold text-lg">
            Rejoindre la JCCED
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
