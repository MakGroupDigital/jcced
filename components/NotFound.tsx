import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#007FFF] to-[#0047AB] text-white">
    <img src="/jcced.png" alt="Logo JCCED" className="w-24 h-24 mb-8" />
    <h1 className="text-6xl font-extrabold mb-4">404</h1>
    <h2 className="text-2xl font-bold mb-2">Page introuvable</h2>
    <p className="mb-8 text-lg text-white/80">Oups, la page que vous cherchez n'existe pas ou a été déplacée.</p>
    <a href="/" className="bg-white text-[#007FFF] px-6 py-3 rounded-xl font-bold text-lg shadow-lg hover:bg-[#007FFF] hover:text-white transition-all">Retour à l'accueil</a>
  </div>
);

export default NotFound;
