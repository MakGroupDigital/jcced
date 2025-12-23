import React, { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 mt-4">
      <label htmlFor="newsletter" className="text-xs text-slate-400">Recevez nos actualités :</label>
      <div className="flex gap-2">
        <input
          id="newsletter"
          type="email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Votre email"
          className="px-3 py-2 rounded-l-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#007FFF] text-slate-900"
        />
        <button type="submit" className="bg-[#007FFF] text-white px-4 py-2 rounded-r-lg font-bold hover:bg-[#0047AB] transition-all">S'inscrire</button>
      </div>
      {sent && <span className="text-green-500 text-xs">Merci pour votre inscription !</span>}
    </form>
  );
};
export default Newsletter;
