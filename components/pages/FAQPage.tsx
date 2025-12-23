import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';

const categories = [
  {
    name: "Adhésion",
    faqs: [
      { q: "Comment devenir membre de la JCCED ?", a: "Pour devenir membre, remplissez le formulaire d'adhésion en ligne, soumettez les documents requis (pièce d'identité, justificatif d'activité) et payez la cotisation annuelle. Votre demande sera traitée sous 48h." },
      { q: "Quels sont les critères d'éligibilité ?", a: "Tout jeune entrepreneur congolais âgé de 18 à 40 ans, porteur d'un projet ou dirigeant d'une entreprise, peut adhérer à la JCCED." },
      { q: "Quel est le montant de la cotisation ?", a: "La cotisation annuelle est de 50 USD pour les membres individuels et 200 USD pour les entreprises." },
    ]
  },
  {
    name: "Services",
    faqs: [
      { q: "Quels services offre la JCCED ?", a: "Nous offrons : formations, mentorat, accès au financement, networking, accompagnement juridique, espaces de coworking et visibilité lors d'événements." },
      { q: "Comment accéder aux formations ?", a: "Les formations sont accessibles via le portail membre. Connectez-vous et consultez le calendrier des formations disponibles." },
      { q: "Proposez-vous du financement ?", a: "Oui, nous facilitons l'accès au financement via nos partenaires bancaires et nos programmes d'investissement dédiés aux startups." },
    ]
  },
  {
    name: "Événements",
    faqs: [
      { q: "Comment participer aux événements ?", a: "Les événements sont annoncés sur notre site et par email. L'inscription se fait en ligne via votre espace membre." },
      { q: "Puis-je proposer un événement ?", a: "Oui, les membres peuvent proposer des événements via le formulaire dédié dans le portail membre." },
    ]
  },
  {
    name: "Technique",
    faqs: [
      { q: "J'ai oublié mon mot de passe", a: "Cliquez sur 'Mot de passe oublié' sur la page de connexion. Un lien de réinitialisation vous sera envoyé par email." },
      { q: "Comment modifier mes informations ?", a: "Connectez-vous à votre espace membre, accédez à 'Mon Profil' et modifiez vos informations." },
    ]
  },
];

const FAQPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [openItems, setOpenItems] = useState<Record<string, number | null>>({});

  const toggleItem = (cat: string, idx: number) => {
    setOpenItems(prev => ({ ...prev, [cat]: prev[cat] === idx ? null : idx }));
  };

  const filteredCategories = categories.map(cat => ({
    ...cat,
    faqs: cat.faqs.filter(f => 
      f.q.toLowerCase().includes(search.toLowerCase()) || 
      f.a.toLowerCase().includes(search.toLowerCase())
    )
  })).filter(cat => cat.faqs.length > 0);

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl md:text-5xl font-black text-slate-900 mb-4">Foire Aux Questions</h1>
          <p className="text-slate-500 text-lg">Trouvez rapidement les réponses à vos questions</p>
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

        <div className="space-y-8">
          {filteredCategories.map(cat => (
            <div key={cat.name}>
              <h2 className="font-display text-xl font-bold text-slate-900 mb-4">{cat.name}</h2>
              <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
                {cat.faqs.map((faq, idx) => (
                  <div key={idx} className="border-b border-slate-100 last:border-0">
                    <button
                      onClick={() => toggleItem(cat.name, idx)}
                      className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors"
                    >
                      <span className="font-medium text-slate-900 pr-4">{faq.q}</span>
                      {openItems[cat.name] === idx ? <ChevronUp size={20} className="text-[#007FFF] shrink-0" /> : <ChevronDown size={20} className="text-slate-400 shrink-0" />}
                    </button>
                    {openItems[cat.name] === idx && (
                      <div className="px-5 pb-5 text-slate-600 text-sm leading-relaxed">{faq.a}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {filteredCategories.length === 0 && (
          <div className="text-center py-12 text-slate-400">Aucune question trouvée</div>
        )}
      </div>
    </div>
  );
};

export default FAQPage;
