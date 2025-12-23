
import React from 'react';
import { Lock, User, ArrowRight } from 'lucide-react';

const MemberPortal: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
      <div>
        <h2 className="font-display text-4xl md:text-5xl font-black text-slate-900 mb-8">Espace Membre JCCED.</h2>
        <p className="text-slate-500 text-lg mb-8 leading-relaxed">
          Accédez à votre tableau de bord exclusif, gérez vos partenariats, participez aux appels d'offres restreints et connectez-vous avec les 12 000 membres du réseau.
        </p>
        
        <ul className="space-y-4">
          {['Réseautage B2B intelligent', 'Accès prioritaire aux financements', 'Formations certifiantes gratuites'].map((item, i) => (
            <li key={i} className="flex items-center gap-4">
              <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-[#007FFF]">
                <ArrowRight size={14} />
              </div>
              <span className="font-bold text-slate-700">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative">
        {/* Background glow */}
        <div className="absolute inset-0 bg-blue-500/20 blur-[100px] -z-10 rounded-full transform scale-75"></div>
        
        <div className="glass p-10 md:p-14 rounded-[3rem] border border-white/40 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-300/30 transition-colors"></div>
          
          <div className="flex items-center justify-between mb-12">
            <div>
              <h3 className="text-2xl font-black text-slate-900">Connexion</h3>
              <p className="text-slate-500 font-medium">Bon retour parmi nous</p>
            </div>
            <div className="w-14 h-14 bg-white rounded-2xl shadow-inner flex items-center justify-center text-[#007FFF]">
              <Lock size={28} />
            </div>
          </div>

          <form className="space-y-6" onSubmit={e => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Email Institutionnel</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-4 flex items-center text-slate-400">
                  <User size={20} />
                </div>
                <input 
                  type="email" 
                  placeholder="nom@jcced.org"
                  className="w-full bg-white/50 border border-slate-200 py-4 pl-12 pr-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#007FFF] transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Mot de Passe</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-4 flex items-center text-slate-400">
                  <Lock size={20} />
                </div>
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full bg-white/50 border border-slate-200 py-4 pl-12 pr-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#007FFF] transition-all"
                />
              </div>
            </div>

            <div className="flex items-center justify-between px-2 text-sm">
              <label className="flex items-center gap-2 cursor-pointer text-slate-500 font-semibold">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-[#007FFF]" />
                Se souvenir
              </label>
              <a href="#" className="text-[#007FFF] font-bold hover:underline">Oublié ?</a>
            </div>

            <button className="w-full bg-[#007FFF] text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-blue-500/20 hover:bg-[#0047AB] transition-all transform hover:scale-[1.02] active:scale-95">
              Accéder au portail
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-200/50 text-center">
            <p className="text-slate-500 font-semibold text-sm">
              Pas encore membre ? <a href="#" className="text-[#CE1021] font-bold">Postuler ici</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberPortal;
