
import React from 'react';
import { NEWS } from '../constants';
import { Calendar, Tag, ChevronRight } from 'lucide-react';

const News: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex items-center justify-between mb-16">
        <div>
          <h2 className="font-display text-4xl font-black text-slate-900 mb-2">Presse & Actualités.</h2>
          <div className="w-12 h-1 bg-[#F7D031] rounded-full"></div>
        </div>
        <button className="hidden md:flex items-center gap-2 bg-white border border-slate-200 px-6 py-3 rounded-xl font-bold text-slate-600 hover:border-[#007FFF] hover:text-[#007FFF] transition-all">
          Toutes les archives <ChevronRight size={18} />
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {NEWS.map((item, idx) => (
          <article 
            key={item.id}
            className="group bg-white rounded-[2rem] overflow-hidden border border-slate-100 hover:shadow-2xl transition-all duration-500 flex flex-col"
          >
            <div className="relative h-64 overflow-hidden">
              <picture>
                <source srcSet={item.image.replace('.jpg', '.webp')} type="image/webp" />
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  loading="lazy"
                />
              </picture>
              <div className="absolute top-6 left-6 flex gap-2">
                <span className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest text-[#007FFF] flex items-center gap-2">
                  <Tag size={12} />
                  {item.category}
                </span>
              </div>
            </div>

            <div className="p-8 flex-1 flex flex-col">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">
                <Calendar size={14} />
                {item.date}
              </div>
              
              <h3 className="font-display text-xl font-black text-slate-900 mb-4 group-hover:text-[#007FFF] transition-colors leading-tight">
                {item.title}
              </h3>
              
              <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-1">
                {item.excerpt}
              </p>
              
              <button className="flex items-center gap-2 font-black text-xs uppercase tracking-[0.2em] text-slate-900 group-hover:text-[#007FFF] transition-colors">
                Lire la suite <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 md:hidden text-center">
        <button className="w-full bg-white border border-slate-200 py-4 rounded-xl font-bold text-slate-600">
          Toutes les archives
        </button>
      </div>
    </div>
  );
};

export default News;
