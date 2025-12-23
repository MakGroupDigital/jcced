import React, { useState } from 'react';

const testimonials = [
  { name: 'A. Mbala', text: 'La JCCED m’a permis de développer mon réseau et d’accélérer mes projets.' },
  { name: 'B. Kanza', text: 'Un écosystème dynamique et inspirant pour la jeunesse congolaise.' },
  { name: 'C. Ilunga', text: 'Des opportunités concrètes et un accompagnement de qualité.' },
];

const Testimonials = () => {
  const [idx, setIdx] = useState(0);
  return (
    <div className="my-16 max-w-2xl mx-auto text-center">
      <h3 className="text-2xl font-bold mb-6">Témoignages</h3>
      <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg">
        <p className="text-lg italic mb-4">“{testimonials[idx].text}”</p>
        <span className="font-bold text-[#007FFF]">{testimonials[idx].name}</span>
      </div>
      <div className="flex justify-center gap-2 mt-4">
        {testimonials.map((_, i) => (
          <button key={i} onClick={() => setIdx(i)} className={`w-3 h-3 rounded-full ${i===idx?'bg-[#007FFF]':'bg-slate-300 dark:bg-slate-600'}`}></button>
        ))}
      </div>
    </div>
  );
};
export default Testimonials;
