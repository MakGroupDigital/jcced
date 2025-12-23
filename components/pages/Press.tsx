import React from 'react';
import { Download, Calendar, ExternalLink, FileText, Image, Video } from 'lucide-react';

const pressReleases = [
  { id: 1, title: "La JCCED lance son programme d'accélération 2025", date: "20 Déc 2024", type: "Communiqué" },
  { id: 2, title: "Partenariat stratégique avec la Banque Centrale du Congo", date: "15 Déc 2024", type: "Communiqué" },
  { id: 3, title: "Inauguration du Hub Innovation de Lubumbashi", date: "10 Déc 2024", type: "Communiqué" },
  { id: 4, title: "Bilan annuel : 1450 entreprises créées en 2024", date: "05 Déc 2024", type: "Rapport" },
];

const mediaKit = [
  { name: "Logo JCCED (PNG)", size: "2.4 MB", icon: Image },
  { name: "Logo JCCED (SVG)", size: "124 KB", icon: Image },
  { name: "Charte graphique", size: "5.8 MB", icon: FileText },
  { name: "Photos officielles", size: "45 MB", icon: Image },
  { name: "Vidéo institutionnelle", size: "120 MB", icon: Video },
];

const Press: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="font-display text-4xl md:text-5xl font-black text-slate-900 mb-4">Espace Presse</h1>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">Retrouvez nos communiqués de presse, ressources médias et contacts pour les journalistes.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">Communiqués récents</h2>
            <div className="space-y-4">
              {pressReleases.map(pr => (
                <div key={pr.id} className="bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-lg hover:border-[#007FFF]/30 transition-all group cursor-pointer">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 ${pr.type === 'Rapport' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                        {pr.type}
                      </span>
                      <h3 className="font-bold text-lg text-slate-900 group-hover:text-[#007FFF] transition-colors">{pr.title}</h3>
                      <p className="text-slate-400 text-sm flex items-center gap-2 mt-2">
                        <Calendar size={14} /> {pr.date}
                      </p>
                    </div>
                    <ExternalLink size={20} className="text-slate-300 group-hover:text-[#007FFF] transition-colors shrink-0" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">Kit Média</h2>
            <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
              {mediaKit.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                      <item.icon size={18} className="text-[#007FFF]" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 text-sm">{item.name}</p>
                      <p className="text-slate-400 text-xs">{item.size}</p>
                    </div>
                  </div>
                  <Download size={18} className="text-slate-300 group-hover:text-[#007FFF] transition-colors" />
                </div>
              ))}
            </div>

            <div className="mt-8 bg-[#007FFF] rounded-2xl p-6 text-white">
              <h3 className="font-bold text-lg mb-2">Contact Presse</h3>
              <p className="text-white/80 text-sm mb-4">Pour toute demande média ou interview</p>
              <p className="font-medium">presse@jcced.org</p>
              <p className="text-white/70 text-sm">+243 812 345 679</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Press;
