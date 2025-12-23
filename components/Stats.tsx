
import React from 'react';
import * as Icons from 'lucide-react';
import { STATS } from '../constants';

const Stats: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="font-display text-4xl font-black text-slate-900 mb-4">Un Impact Réel.</h2>
        <div className="w-20 h-1.5 bg-[#007FFF] mx-auto rounded-full"></div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {STATS.map((stat, index) => {
          // Dynamically resolve icon
          const IconComponent = (Icons as any)[stat.icon];
          
          return (
            <div 
              key={index} 
              className="group relative bg-white p-8 rounded-3xl border border-slate-100 hover:border-[#007FFF] transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 transform hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-[#007FFF] mb-6 group-hover:bg-[#007FFF] group-hover:text-white transition-colors duration-500">
                {IconComponent && <IconComponent size={32} />}
              </div>
              
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-4xl font-black text-slate-900 tracking-tight">
                  {stat.value.toLocaleString()}
                </span>
                <span className="text-[#007FFF] font-black text-2xl">{stat.suffix}</span>
              </div>
              
              <p className="text-slate-500 font-semibold text-sm uppercase tracking-wider">
                {stat.label}
              </p>

              {/* Decorative gradient corner */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-50 to-transparent rounded-tr-3xl -z-10 group-hover:opacity-0 transition-opacity"></div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Stats;
