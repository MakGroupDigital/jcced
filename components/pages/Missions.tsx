import React from 'react';
import { Target, Lightbulb, Users, Globe, TrendingUp, Shield, Heart, Zap } from 'lucide-react';

const missions = [
  { icon: Target, title: "Promouvoir l'entrepreneuriat", desc: "Encourager et soutenir la création d'entreprises par les jeunes congolais à travers des programmes d'accompagnement structurés." },
  { icon: Lightbulb, title: "Stimuler l'innovation", desc: "Favoriser l'émergence de solutions innovantes répondant aux défis économiques et sociaux de la RDC." },
  { icon: Users, title: "Fédérer la jeunesse", desc: "Créer un réseau solide d'entrepreneurs partageant les mêmes valeurs et ambitions pour le développement du pays." },
  { icon: Globe, title: "Rayonner à l'international", desc: "Positionner les entrepreneurs congolais sur la scène africaine et mondiale à travers des partenariats stratégiques." },
];

const values = [
  { icon: Shield, title: "Intégrité", desc: "Agir avec honnêteté et transparence dans toutes nos actions." },
  { icon: Heart, title: "Solidarité", desc: "S'entraider et partager les connaissances pour grandir ensemble." },
  { icon: Zap, title: "Excellence", desc: "Viser l'excellence dans tout ce que nous entreprenons." },
  { icon: TrendingUp, title: "Impact", desc: "Mesurer notre succès par l'impact positif sur la société." },
];

const Missions: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="text-[#007FFF] font-bold text-sm tracking-[0.2em] uppercase mb-4">Notre Raison d'Être</div>
          <h1 className="font-display text-4xl md:text-5xl font-black text-slate-900 mb-6">Nos Missions</h1>
          <p className="text-slate-500 text-lg max-w-3xl mx-auto">
            La JCCED-RDC œuvre pour transformer le potentiel entrepreneurial de la jeunesse congolaise en moteur de développement économique durable.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {missions.map((m, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-8 border border-slate-100 hover:shadow-xl hover:border-[#007FFF]/30 transition-all group">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#007FFF] transition-colors">
                <m.icon size={28} className="text-[#007FFF] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 mb-3">{m.title}</h3>
              <p className="text-slate-500 leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-[#007FFF] to-[#0047AB] rounded-3xl p-10 md:p-16 text-white mb-20">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl font-black mb-6">Notre Vision</h2>
            <p className="text-xl md:text-2xl leading-relaxed text-white/90">
              "Faire de la RDC un hub entrepreneurial de référence en Afrique, où chaque jeune a les moyens de transformer ses idées en entreprises prospères."
            </p>
          </div>
        </div>

        <div className="text-center mb-12">
          <h2 className="font-display text-3xl font-black text-slate-900 mb-4">Nos Valeurs</h2>
          <p className="text-slate-500">Les principes qui guident nos actions au quotidien</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-100 text-center hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                <v.icon size={24} className="text-[#007FFF]" />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">{v.title}</h3>
              <p className="text-slate-500 text-sm">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Missions;
