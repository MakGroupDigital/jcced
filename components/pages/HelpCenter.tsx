import React, { useState } from 'react';
import { Search, ChevronDown, ChevronUp, Mail, Phone, MessageCircle } from 'lucide-react';

const faqs = [
  { q: "Comment devenir membre de la JCCED ?", a: "Pour devenir membre, rendez-vous sur la page 'Devenir Membre', remplissez le formulaire d'adhésion et soumettez les documents requis. Notre équipe examinera votre candidature sous 48h." },
  { q: "Quels sont les avantages d'être membre ?", a: "Les membres bénéficient d'un accès au réseau d'entrepreneurs, des formations gratuites, du mentorat, des opportunités de financement et de la visibilité lors de nos événements." },
  { q: "Comment contacter le support ?", a: "Vous pouvez nous contacter par email à support@jcced.org, par téléphone au +243 812 345 678, ou via le chat en ligne disponible sur notre site." },
  { q: "Où sont situées vos branches ?", a: "Nous avons des branches dans 6 provinces : Kinshasa, Haut-Katanga, Lualaba, Nord-Kivu, Kongo Central et Tshopo. Consultez la section Écosystème pour plus de détails." },
  { q: "Comment soumettre un projet ?", a: "Les membres peuvent soumettre leurs projets via le portail membre. Connectez-vous, accédez à 'Mes Projets' et cliquez sur 'Nouveau Projet'." },
];

const HelpCenter: React.FC = () => {
  const [search, setSearch] = useState('');
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const filtered = faqs.filter(f => f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl md:text-5xl font-black text-slate-900 mb-4">Centre d'aide</h1>
          <p className="text-slate-500 text-lg">Comment pouvons-nous vous aider aujourd'hui ?</p>
        </div>

        <div className="relative mb-12">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Rechercher une question..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:border-[#007FFF] focus:ring-2 focus:ring-blue-100 outline-none transition-all"
          />
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden mb-12">
          {filtered.map((faq, idx) => (
            <div key={idx} className="border-b border-slate-100 last:border-0">
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
              >
                <span className="font-semibold text-slate-900">{faq.q}</span>
                {openIdx === idx ? <ChevronUp size={20} className="text-[#007FFF]" /> : <ChevronDown size={20} className="text-slate-400" />}
              </button>
              {openIdx === idx && (
                <div className="px-6 pb-6 text-slate-600">{faq.a}</div>
              )}
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="p-12 text-center text-slate-400">Aucun résultat trouvé</div>
          )}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Mail, title: "Email", desc: "support@jcced.org", action: "mailto:support@jcced.org" },
            { icon: Phone, title: "Téléphone", desc: "+243 812 345 678", action: "tel:+243812345678" },
            { icon: MessageCircle, title: "Chat", desc: "Disponible 24/7", action: "#" },
          ].map((c, i) => (
            <a key={i} href={c.action} className="bg-white p-6 rounded-2xl border border-slate-100 hover:border-[#007FFF] hover:shadow-lg transition-all text-center group">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#007FFF] transition-colors">
                <c.icon size={24} className="text-[#007FFF] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-bold text-slate-900 mb-1">{c.title}</h3>
              <p className="text-slate-500 text-sm">{c.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
