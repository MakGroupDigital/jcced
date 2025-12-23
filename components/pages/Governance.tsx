import React from 'react';
import { Linkedin, Mail } from 'lucide-react';

const leadership = [
  { name: "Jean-Pierre Mukendi", role: "Président National", image: "https://picsum.photos/seed/leader1/400/400", bio: "Entrepreneur tech, fondateur de 3 startups à succès." },
  { name: "Marie-Claire Kabongo", role: "Vice-Présidente", image: "https://picsum.photos/seed/leader2/400/400", bio: "Experte en développement économique et finance." },
  { name: "Patrick Tshisekedi", role: "Secrétaire Général", image: "https://picsum.photos/seed/leader3/400/400", bio: "Avocat d'affaires, spécialiste du droit OHADA." },
  { name: "Grâce Mwamba", role: "Trésorière Nationale", image: "https://picsum.photos/seed/leader4/400/400", bio: "Expert-comptable, 15 ans d'expérience en audit." },
];

const board = [
  { name: "Dr. Emmanuel Luzolo", role: "Conseiller Stratégique" },
  { name: "Carine Mutombo", role: "Directrice des Partenariats" },
  { name: "Fiston Kalala", role: "Directeur de l'Innovation" },
  { name: "Nadine Kasongo", role: "Directrice Communication" },
  { name: "Hervé Mbaya", role: "Directeur des Opérations" },
  { name: "Sylvie Ilunga", role: "Directrice Formation" },
];

const Governance: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="text-[#007FFF] font-bold text-sm tracking-[0.2em] uppercase mb-4">Leadership</div>
          <h1 className="font-display text-4xl md:text-5xl font-black text-slate-900 mb-6">Notre Gouvernance</h1>
          <p className="text-slate-500 text-lg max-w-3xl mx-auto">
            Une équipe de leaders passionnés et expérimentés, dédiés au développement de l'entrepreneuriat jeune en RDC.
          </p>
        </div>

        <h2 className="font-display text-2xl font-bold text-slate-900 mb-8">Bureau Exécutif</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {leadership.map((leader, idx) => (
            <div key={idx} className="bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all group">
              <div className="aspect-square overflow-hidden">
                <img src={leader.image} alt={leader.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-slate-900">{leader.name}</h3>
                <p className="text-[#007FFF] font-medium text-sm mb-3">{leader.role}</p>
                <p className="text-slate-500 text-sm mb-4">{leader.bio}</p>
                <div className="flex gap-2">
                  <a href="#" className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 hover:bg-[#007FFF] hover:text-white transition-all">
                    <Linkedin size={16} />
                  </a>
                  <a href="#" className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 hover:bg-[#007FFF] hover:text-white transition-all">
                    <Mail size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <h2 className="font-display text-2xl font-bold text-slate-900 mb-8">Conseil d'Administration</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {board.map((member, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-5 border border-slate-100 flex items-center gap-4 hover:shadow-lg hover:border-[#007FFF]/30 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-50 rounded-xl flex items-center justify-center font-bold text-[#007FFF]">
                {member.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h3 className="font-bold text-slate-900">{member.name}</h3>
                <p className="text-slate-500 text-sm">{member.role}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-100">
          <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">Structure Organisationnelle</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-[#007FFF] mb-3">Assemblée Générale</h3>
              <p className="text-slate-500 text-sm">Organe suprême composé de tous les membres, se réunit annuellement pour les décisions stratégiques.</p>
            </div>
            <div>
              <h3 className="font-bold text-[#007FFF] mb-3">Conseil d'Administration</h3>
              <p className="text-slate-500 text-sm">Définit les orientations stratégiques et supervise l'exécution des programmes.</p>
            </div>
            <div>
              <h3 className="font-bold text-[#007FFF] mb-3">Bureau Exécutif</h3>
              <p className="text-slate-500 text-sm">Assure la gestion quotidienne et la mise en œuvre des décisions du Conseil.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Governance;
