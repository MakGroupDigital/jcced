import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-24 pb-12 overflow-hidden relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-8" style={{height:'56px'}}>
              <img src="/jcced.png" alt="JCCED Logo" style={{height:'100%', maxHeight:'64px', width:'auto', objectFit:'contain', display:'block', borderRadius:'12px'}} />
              <div>
                <span className="font-display font-bold text-xl tracking-tight text-white">JCCED</span>
                <span className="ml-1 text-[#007FFF] font-bold text-xl">.RDC</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              L'institution faîtière de la jeunesse entreprenante congolaise. Ensemble, bâtissons l'avenir économique du pays.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 hover:bg-[#007FFF] hover:text-white transition-all" aria-label={Icon.displayName || 'Réseau social'}>
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-8">Navigation</h4>
            <ul className="space-y-4">
              <li><a href="/#home" className="text-slate-400 hover:text-white text-sm transition-colors">Accueil</a></li>
              <li><a href="/#ecosystem" className="text-slate-400 hover:text-white text-sm transition-colors">Écosystème</a></li>
              <li><Link to="/missions" className="text-slate-400 hover:text-white text-sm transition-colors">Missions</Link></li>
              <li><Link to="/gouvernance" className="text-slate-400 hover:text-white text-sm transition-colors">Gouvernance</Link></li>
              <li><Link to="/rejoindre" className="text-slate-400 hover:text-white text-sm transition-colors">Devenir Membre</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-8">Ressources</h4>
            <ul className="space-y-4">
              <li><Link to="/aide" className="text-slate-400 hover:text-white text-sm transition-colors">Centre d'aide</Link></li>
              <li><Link to="/opportunites" className="text-slate-400 hover:text-white text-sm transition-colors">Opportunités</Link></li>
              <li><Link to="/presse" className="text-slate-400 hover:text-white text-sm transition-colors">Presse</Link></li>
              <li><Link to="/rapports" className="text-slate-400 hover:text-white text-sm transition-colors">Rapports Annuels</Link></li>
              <li><Link to="/faq" className="text-slate-400 hover:text-white text-sm transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-8">Contact</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <MapPin size={20} className="text-[#007FFF] shrink-0" />
                <span className="text-slate-400 text-sm">
                  Boulevard du 30 Juin, Immeuble Royale, <br />
                  Commune de la Gombe, Kinshasa - RDC
                </span>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={20} className="text-[#007FFF] shrink-0" />
                <a href="tel:+243812345678" className="text-slate-400 text-sm hover:text-white transition-colors">+243 812 345 678</a>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={20} className="text-[#007FFF] shrink-0" />
                <a href="mailto:contact@jcced.org" className="text-slate-400 text-sm hover:text-white transition-colors">contact@jcced.org</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center gap-2 w-full md:w-auto">
            <p className="text-slate-500 text-xs">
              © {new Date().getFullYear()} JCCED-RDC. Tous droits réservés.
            </p>
            <span className="text-slate-400 text-xs">Powered by: <b>MboMa & Co</b></span>
          </div>
          <div className="flex gap-8">
            <a href="/politique-de-confidentialite" className="text-slate-500 hover:text-white text-xs transition-colors">Politique de Confidentialité</a>
            <a href="/mentions-legales" className="text-slate-500 hover:text-white text-xs transition-colors">Mentions Légales</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
