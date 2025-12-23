
import React from 'react';
import { PROVINCES } from '../constants';
import { MapPin, ArrowUpRight } from 'lucide-react';

const Branches: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
        <div className="max-w-2xl">
          <div className="text-[#007FFF] font-bold text-sm tracking-[0.2em] uppercase mb-4">Réseau National</div>
          <h2 className="font-display text-4xl md:text-5xl font-black text-slate-900 mb-6">Un écosystème interconnecté.</h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Notre présence s'étend sur l'ensemble du territoire national pour offrir aux jeunes entrepreneurs les outils nécessaires au développement de leurs projets, peu importe leur localisation.
          </p>
        </div>
        <button className="flex items-center gap-2 font-bold text-[#007FFF] hover:underline">
          Voir la carte interactive <ArrowUpRight size={20} />
        </button>
      </div>

      {/* Bento Grid Layout for Branches */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROVINCES.map((province, idx) => (
          <div 
            key={province.id}
            className={`group relative overflow-hidden rounded-[2.5rem] p-8 transition-all duration-700 hover:shadow-2xl ${
              idx === 0 ? 'md:col-span-2 md:row-span-2 min-h-[400px] bg-[#007FFF]' : 'bg-white border border-slate-100'
            }`}
          >
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 ${
                  idx === 0 ? 'bg-white/20 text-white' : 'bg-blue-50 text-[#007FFF]'
                }`}>
                  <MapPin size={24} />
                </div>
                
                <h3 className={`font-display text-2xl font-black mb-2 ${
                  idx === 0 ? 'text-white' : 'text-slate-900'
                }`}>
                  {province.name}
                </h3>
                
                <p className={`font-medium mb-6 ${
                  idx === 0 ? 'text-white/70' : 'text-slate-400'
                }`}>
                  {province.impact}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex -space-x-3">
                    {[1,2,3].map(i => (
                      <div key={i} className={`w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-slate-200`}>
                        <picture>
                          <source srcSet={`https://picsum.photos/seed/member${idx}${i}/100.webp`} type="image/webp" />
                          <img src={`https://picsum.photos/seed/member${idx}${i}/100`} alt="Member" className="w-full h-full object-cover" loading="lazy" />
                        </picture>
                      </div>
                    ))}
                    <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500">
                      +{province.members >= 1000 ? (province.members/1000).toFixed(1) + 'k' : province.members}
                    </div>
                  </div>
                  <span className={`text-sm font-bold ${idx === 0 ? 'text-white' : 'text-slate-900'}`}>Membres Actifs</span>
                </div>

                <div className={`px-4 py-2 rounded-full inline-block text-xs font-black uppercase tracking-widest ${
                  province.status === 'active' 
                    ? (idx === 0 ? 'bg-white text-[#007FFF]' : 'bg-green-50 text-green-600') 
                    : 'bg-orange-50 text-orange-600'
                }`}>
                  {province.status === 'active' ? 'Opérationnel' : province.status === 'growing' ? 'En Expansion' : 'En Planification'}
                </div>
              </div>
            </div>

            {/* Background Decoration for First Item */}
            {idx === 0 && (
              <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none overflow-hidden">
                <div className="absolute top-10 right-10 w-64 h-64 border-8 border-white rounded-full"></div>
                <div className="absolute -bottom-20 -left-20 w-96 h-96 border-8 border-white rounded-full"></div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Branches;
