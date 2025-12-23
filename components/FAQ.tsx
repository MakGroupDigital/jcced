import React, { useState } from 'react';

const faqs = [
  { q: 'Comment devenir membre ?', a: 'Cliquez sur “Devenir Membre” dans le menu ou contactez-nous via le portail.' },
  { q: 'Quels sont les avantages ?', a: 'Accès à un réseau, des événements, des ressources et un accompagnement personnalisé.' },
  { q: 'La JCCED est-elle ouverte à tous ?', a: 'Oui, toute la jeunesse entreprenante congolaise peut rejoindre.' },
];

const FAQ = () => {
  const [open, setOpen] = useState<number|null>(null);
  return (
    <div className="my-16 max-w-2xl mx-auto">
      <h3 className="text-2xl font-bold mb-6 text-center">FAQ</h3>
      {faqs.map((item, i) => (
        <div key={i} className="mb-4 border-b border-slate-200 dark:border-slate-700">
          <button onClick={() => setOpen(open===i?null:i)} className="w-full text-left py-3 font-semibold text-[#007FFF] flex justify-between items-center">
            {item.q}
            <span>{open===i ? '-' : '+'}</span>
          </button>
          {open===i && <div className="pb-4 text-slate-700 dark:text-slate-200">{item.a}</div>}
        </div>
      ))}
    </div>
  );
};
export default FAQ;
