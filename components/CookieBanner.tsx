import React, { useEffect, useState } from 'react';

const CookieBanner = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const last = localStorage.getItem('cookieBannerLast');
    if (!last || Date.now() - Number(last) > 23*60*60*1000) setShow(true);
  }, []);
  const handle = (action: 'accept'|'customize'|'reject') => {
    localStorage.setItem('cookieBannerLast', Date.now().toString());
    setShow(false);
    if (action==='reject') alert('Certaines fonctionnalités pourraient être limitées sans cookies.');
  };
  if (!show) return null;
  return (
    <div className="fixed bottom-0 left-0 w-full bg-slate-900 text-white p-6 z-50 flex flex-col md:flex-row items-center justify-between gap-4 shadow-2xl animate-fade-in">
      <div className="flex-1">
        <b>Nous utilisons des cookies et du cache</b> pour améliorer votre expérience. Après 23h, ce message réapparaîtra.
      </div>
      <div className="flex gap-2 mt-2 md:mt-0">
        <button onClick={()=>handle('accept')} className="bg-[#007FFF] px-4 py-2 rounded-lg font-bold hover:bg-[#0047AB] transition-all">Tout accepter</button>
        <button onClick={()=>handle('customize')} className="bg-white text-[#007FFF] px-4 py-2 rounded-lg font-bold hover:bg-blue-100 transition-all">Personnaliser</button>
        <button onClick={()=>handle('reject')} className="bg-slate-700 px-4 py-2 rounded-lg font-bold hover:bg-slate-600 transition-all">Tout refuser</button>
      </div>
    </div>
  );
};
export default CookieBanner;
