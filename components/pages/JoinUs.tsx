import React, { useState } from 'react';
import { Check, ChevronRight, User, Building, Upload, AlertCircle } from 'lucide-react';

const benefits = [
  "Accès au réseau de 12,000+ entrepreneurs",
  "Formations et ateliers gratuits",
  "Mentorat personnalisé",
  "Accès facilité au financement",
  "Espaces de coworking",
  "Visibilité lors des événements",
];

const JoinUs: React.FC = () => {
  const [memberType, setMemberType] = useState<'individual' | 'company'>('individual');
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '', city: '',
    companyName: '', sector: '', employees: '', description: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 pt-32 pb-20 flex items-center justify-center">
        <div className="max-w-md mx-auto px-6 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={40} className="text-green-600" />
          </div>
          <h1 className="font-display text-3xl font-black text-slate-900 mb-4">Demande envoyée !</h1>
          <p className="text-slate-500 mb-8">Votre demande d'adhésion a été soumise avec succès. Notre équipe l'examinera sous 48h et vous contactera par email.</p>
          <a href="/" className="inline-flex items-center gap-2 bg-[#007FFF] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#0047AB] transition-all">
            Retour à l'accueil <ChevronRight size={18} />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <div className="sticky top-32">
              <div className="text-[#007FFF] font-bold text-sm tracking-[0.2em] uppercase mb-4">Rejoignez-nous</div>
              <h1 className="font-display text-4xl font-black text-slate-900 mb-6">Devenir Membre</h1>
              <p className="text-slate-500 mb-8">Rejoignez la plus grande communauté d'entrepreneurs jeunes en RDC et accédez à des ressources exclusives.</p>
              
              <div className="bg-white rounded-2xl p-6 border border-slate-100 mb-6">
                <h3 className="font-bold text-slate-900 mb-4">Avantages membres</h3>
                <ul className="space-y-3">
                  {benefits.map((b, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-slate-600">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                        <Check size={12} className="text-green-600" />
                      </div>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-blue-50 rounded-2xl p-6">
                <h3 className="font-bold text-slate-900 mb-2">Cotisation annuelle</h3>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-display text-3xl font-black text-[#007FFF]">{memberType === 'individual' ? '50' : '200'}</span>
                  <span className="text-slate-500">USD/an</span>
                </div>
                <p className="text-slate-500 text-sm">{memberType === 'individual' ? 'Membre individuel' : 'Membre entreprise'}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl p-8 border border-slate-100">
              <div className="flex gap-4 mb-8">
                <button
                  onClick={() => setMemberType('individual')}
                  className={`flex-1 flex items-center justify-center gap-3 p-4 rounded-xl border-2 transition-all ${memberType === 'individual' ? 'border-[#007FFF] bg-blue-50' : 'border-slate-200'}`}
                >
                  <User size={24} className={memberType === 'individual' ? 'text-[#007FFF]' : 'text-slate-400'} />
                  <span className={`font-semibold ${memberType === 'individual' ? 'text-[#007FFF]' : 'text-slate-600'}`}>Individuel</span>
                </button>
                <button
                  onClick={() => setMemberType('company')}
                  className={`flex-1 flex items-center justify-center gap-3 p-4 rounded-xl border-2 transition-all ${memberType === 'company' ? 'border-[#007FFF] bg-blue-50' : 'border-slate-200'}`}
                >
                  <Building size={24} className={memberType === 'company' ? 'text-[#007FFF]' : 'text-slate-400'} />
                  <span className={`font-semibold ${memberType === 'company' ? 'text-[#007FFF]' : 'text-slate-600'}`}>Entreprise</span>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Prénom *</label>
                    <input type="text" required value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#007FFF] focus:ring-2 focus:ring-blue-100 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Nom *</label>
                    <input type="text" required value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#007FFF] focus:ring-2 focus:ring-blue-100 outline-none transition-all" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email *</label>
                  <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#007FFF] focus:ring-2 focus:ring-blue-100 outline-none transition-all" />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Téléphone *</label>
                    <input type="tel" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#007FFF] focus:ring-2 focus:ring-blue-100 outline-none transition-all" placeholder="+243" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Ville *</label>
                    <select required value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#007FFF] focus:ring-2 focus:ring-blue-100 outline-none transition-all">
                      <option value="">Sélectionner</option>
                      <option value="kinshasa">Kinshasa</option>
                      <option value="lubumbashi">Lubumbashi</option>
                      <option value="goma">Goma</option>
                      <option value="matadi">Matadi</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>
                </div>

                {memberType === 'company' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Nom de l'entreprise *</label>
                      <input type="text" required value={formData.companyName} onChange={e => setFormData({...formData, companyName: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#007FFF] focus:ring-2 focus:ring-blue-100 outline-none transition-all" />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Secteur d'activité *</label>
                        <select required value={formData.sector} onChange={e => setFormData({...formData, sector: e.target.value})}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#007FFF] focus:ring-2 focus:ring-blue-100 outline-none transition-all">
                          <option value="">Sélectionner</option>
                          <option value="tech">Technologie</option>
                          <option value="commerce">Commerce</option>
                          <option value="agriculture">Agriculture</option>
                          <option value="services">Services</option>
                          <option value="industrie">Industrie</option>
                          <option value="autre">Autre</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Nombre d'employés</label>
                        <select value={formData.employees} onChange={e => setFormData({...formData, employees: e.target.value})}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#007FFF] focus:ring-2 focus:ring-blue-100 outline-none transition-all">
                          <option value="">Sélectionner</option>
                          <option value="1-5">1-5</option>
                          <option value="6-20">6-20</option>
                          <option value="21-50">21-50</option>
                          <option value="50+">50+</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Décrivez votre activité / projet *</label>
                  <textarea required rows={4} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#007FFF] focus:ring-2 focus:ring-blue-100 outline-none transition-all resize-none"
                    placeholder="Parlez-nous de votre activité entrepreneuriale..." />
                </div>

                <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-xl">
                  <AlertCircle size={20} className="text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-800">En soumettant ce formulaire, vous acceptez nos conditions d'adhésion et notre politique de confidentialité.</p>
                </div>

                <button type="submit" className="w-full bg-[#007FFF] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#0047AB] transition-all flex items-center justify-center gap-2">
                  Soumettre ma demande <ChevronRight size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JoinUs;
