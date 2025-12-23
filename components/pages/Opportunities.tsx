import React, { useState } from 'react';
import { Briefcase, MapPin, Clock, Filter, ChevronRight, DollarSign, Users, Rocket } from 'lucide-react';

const opportunities = [
  { id: 1, title: "Appel à Projets Innovation 2024", type: "Financement", location: "National", deadline: "31 Jan 2025", amount: "50,000 USD", desc: "Programme de financement pour startups tech innovantes." },
  { id: 2, title: "Stage - Assistant Marketing Digital", type: "Stage", location: "Kinshasa", deadline: "15 Jan 2025", amount: "500 USD/mois", desc: "Rejoignez notre équipe marketing pour une expérience enrichissante." },
  { id: 3, title: "Partenariat Distribution Locale", type: "Partenariat", location: "Lubumbashi", deadline: "28 Fév 2025", amount: "Variable", desc: "Recherche de partenaires pour distribution de produits locaux." },
  { id: 4, title: "Bourse Formation Entrepreneuriat", type: "Formation", location: "En ligne", deadline: "20 Jan 2025", amount: "Gratuit", desc: "Formation certifiante de 3 mois en gestion d'entreprise." },
  { id: 5, title: "Concours Meilleur Business Plan", type: "Concours", location: "National", deadline: "10 Fév 2025", amount: "25,000 USD", desc: "Présentez votre business plan et gagnez un financement." },
];

const types = ["Tous", "Financement", "Stage", "Partenariat", "Formation", "Concours"];

const Opportunities: React.FC = () => {
  const [filter, setFilter] = useState("Tous");

  const filtered = filter === "Tous" ? opportunities : opportunities.filter(o => o.type === filter);

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl md:text-5xl font-black text-slate-900 mb-4">Opportunités</h1>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">Découvrez les opportunités de financement, stages, partenariats et formations disponibles pour nos membres.</p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center mb-10">
          {types.map(t => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-5 py-2 rounded-full font-semibold text-sm transition-all ${filter === t ? 'bg-[#007FFF] text-white' : 'bg-white text-slate-600 border border-slate-200 hover:border-[#007FFF]'}`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid gap-6">
          {filtered.map(opp => (
            <div key={opp.id} className="bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-lg hover:border-[#007FFF]/30 transition-all group">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      opp.type === 'Financement' ? 'bg-green-100 text-green-700' :
                      opp.type === 'Stage' ? 'bg-blue-100 text-blue-700' :
                      opp.type === 'Partenariat' ? 'bg-purple-100 text-purple-700' :
                      opp.type === 'Formation' ? 'bg-orange-100 text-orange-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>{opp.type}</span>
                  </div>
                  <h3 className="font-bold text-xl text-slate-900 mb-2 group-hover:text-[#007FFF] transition-colors">{opp.title}</h3>
                  <p className="text-slate-500 text-sm mb-4">{opp.desc}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                    <span className="flex items-center gap-1"><MapPin size={14} /> {opp.location}</span>
                    <span className="flex items-center gap-1"><Clock size={14} /> {opp.deadline}</span>
                    <span className="flex items-center gap-1"><DollarSign size={14} /> {opp.amount}</span>
                  </div>
                </div>
                <button className="flex items-center gap-2 bg-[#007FFF] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#0047AB] transition-all whitespace-nowrap">
                  Postuler <ChevronRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Opportunities;
