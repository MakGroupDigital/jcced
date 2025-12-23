import React from 'react';
import { Download, FileText, Calendar, TrendingUp, Users, Briefcase } from 'lucide-react';

const reports = [
  { year: 2024, title: "Rapport Annuel 2024", pages: 86, size: "12.4 MB", highlights: ["12,000+ membres actifs", "1,450 entreprises créées", "250M$ investissements facilités"] },
  { year: 2023, title: "Rapport Annuel 2023", pages: 72, size: "10.2 MB", highlights: ["9,500 membres actifs", "1,100 entreprises créées", "180M$ investissements facilités"] },
  { year: 2022, title: "Rapport Annuel 2022", pages: 64, size: "8.8 MB", highlights: ["7,200 membres actifs", "850 entreprises créées", "120M$ investissements facilités"] },
  { year: 2021, title: "Rapport Annuel 2021", pages: 58, size: "7.5 MB", highlights: ["5,000 membres actifs", "600 entreprises créées", "80M$ investissements facilités"] },
];

const AnnualReports: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="font-display text-4xl md:text-5xl font-black text-slate-900 mb-4">Rapports Annuels</h1>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">Consultez nos rapports d'activité et découvrez l'impact de la JCCED sur l'entrepreneuriat congolais.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {[
            { icon: Users, label: "Membres actifs", value: "12,000+", color: "blue" },
            { icon: Briefcase, label: "Entreprises créées", value: "1,450", color: "green" },
            { icon: TrendingUp, label: "Croissance annuelle", value: "+26%", color: "purple" },
          ].map((stat, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-100 text-center">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 ${
                stat.color === 'blue' ? 'bg-blue-100' : stat.color === 'green' ? 'bg-green-100' : 'bg-purple-100'
              }`}>
                <stat.icon size={28} className={
                  stat.color === 'blue' ? 'text-blue-600' : stat.color === 'green' ? 'text-green-600' : 'text-purple-600'
                } />
              </div>
              <p className="font-display text-3xl font-black text-slate-900 mb-1">{stat.value}</p>
              <p className="text-slate-500 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          {reports.map(report => (
            <div key={report.year} className="bg-white rounded-2xl p-6 md:p-8 border border-slate-100 hover:shadow-lg hover:border-[#007FFF]/30 transition-all">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-20 bg-gradient-to-br from-[#007FFF] to-[#0047AB] rounded-xl flex items-center justify-center shrink-0">
                    <FileText size={32} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-slate-900 mb-1">{report.title}</h3>
                    <p className="text-slate-400 text-sm mb-3">{report.pages} pages • {report.size}</p>
                    <div className="flex flex-wrap gap-2">
                      {report.highlights.map((h, i) => (
                        <span key={i} className="px-3 py-1 bg-slate-100 rounded-full text-xs font-medium text-slate-600">{h}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 px-5 py-3 border border-slate-200 rounded-xl font-semibold text-slate-700 hover:border-[#007FFF] hover:text-[#007FFF] transition-all">
                    Aperçu
                  </button>
                  <button className="flex items-center gap-2 bg-[#007FFF] text-white px-5 py-3 rounded-xl font-bold hover:bg-[#0047AB] transition-all">
                    <Download size={18} /> Télécharger
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnnualReports;
