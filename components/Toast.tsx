import React, { useState } from 'react';

const Toast = ({ message, onClose }: { message: string, onClose: () => void }) => (
  <div className="fixed bottom-20 right-8 z-50 bg-[#007FFF] text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-4 animate-fade-in">
    <span>{message}</span>
    <button onClick={onClose} className="ml-2 text-white/80 hover:text-white font-bold">✕</button>
  </div>
);

export default Toast;
