import React from 'react';

const Loader = () => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
    <div className="w-16 h-16 border-4 border-blue-200 border-t-[#007FFF] rounded-full animate-spin"></div>
  </div>
);

export default Loader;
