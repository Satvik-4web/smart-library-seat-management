import React, { useEffect, useState } from 'react';
import { Info, CheckCircle, WarningCircle, X } from '@phosphor-icons/react';
import clsx from 'clsx';

export default function Toast({ message, type = 'info', onClose }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => setIsVisible(true), 10);
    const hideTimer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 200);
    }, 3200);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [onClose]);

  return (
    <div className={clsx(
      "fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl shadow-xl text-xs font-bold flex items-center gap-3 transition-all duration-250 backdrop-blur-xl border select-none max-w-sm sm:max-w-md",
      isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-2 scale-95 pointer-events-none",
      type === 'success' ? "bg-emerald-950/90 text-emerald-100 border-emerald-500/30" :
      type === 'error' ? "bg-red-950/90 text-red-100 border-red-500/30" :
      "bg-zinc-900/90 text-zinc-100 border-zinc-700/50"
    )}>
      {type === 'success' && <CheckCircle weight="fill" className="w-4 h-4 text-emerald-400 shrink-0" />}
      {type === 'error' && <WarningCircle weight="fill" className="w-4 h-4 text-red-400 shrink-0" />}
      {type === 'info' && <Info weight="fill" className="w-4 h-4 text-sky-400 shrink-0" />}
      
      <span className="flex-1 leading-snug">{message}</span>

      <button 
        onClick={() => {
          setIsVisible(false);
          setTimeout(onClose, 200);
        }}
        className="p-1 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-colors"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
