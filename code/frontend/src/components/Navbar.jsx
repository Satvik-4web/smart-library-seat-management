import React from 'react';
import { List, SignOut, Cube, ArrowRight } from '@phosphor-icons/react';
import clsx from 'clsx';

export default function Navbar({ currentView, studentId, onLogout, isAdmin, navigate }) {
  const NavLink = ({ view, label }) => {
    const isActive = currentView === view;
    return (
      <button 
        aria-current={isActive ? "page" : undefined} onClick={() => navigate(view)}
        className={clsx(
          "px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-150 whitespace-nowrap shrink-0",
          isActive 
            ? "text-[#780000] bg-red-50/80 font-black shadow-2xs" 
            : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100/70"
        )}
      >
        {label}
      </button>
    );
  };

  return (
    <header className="portal-nav w-full flex flex-col relative z-40 bg-white shadow-xs">
      {/* Top Institutional Identity Bar */}
      <div className="bg-[#780000] text-white py-3 px-6 md:px-12 flex items-center justify-between border-b border-[#5A0000]">
        <div 
          className="flex items-center gap-4 cursor-pointer group select-none" 
          onClick={() => navigate('home')}
        >
          <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#780000] font-black text-base shadow-sm group-hover:scale-105 transition-transform">
            TI
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-bold tracking-widest text-red-200 uppercase opacity-90">
              Thapar Institute of Engineering & Technology
            </span>
            <div className="flex items-center gap-2">
              <h1 className="text-lg md:text-xl font-black tracking-tight leading-tight">
                Nava Nalanda Central Library
              </h1>
              <span className="hidden sm:inline-block text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-yellow-400 text-amber-950 font-mono">
                Smart Digital Twin
              </span>
            </div>
          </div>
        </div>

      </div>
      {/* Secondary Clean Module Navigation */}
      <div className="bg-white/95 backdrop-blur-md border-b border-zinc-200/80">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-4">
          <nav className="flex-1 flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5">
            <NavLink view="home" label="Overview" />
            <NavLink view="about" label="About Library" />
            <NavLink view="services" label="Services" />
            <NavLink view="collections" label="Collections" />
            <NavLink view="resources" label="E-Resources" />
            <NavLink view="rules" label="Regulations" />
          </nav>
          
          <div className="hidden sm:flex shrink-0 items-center gap-2 pl-3 border-l border-zinc-200">
            {studentId || isAdmin ? (
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-zinc-600 bg-zinc-100 px-2 py-0.5 rounded-md">
                  {isAdmin ? 'Administrator' : `Roll: ${studentId}`}
                </span>
                <button 
                  onClick={onLogout}
                  className="flex items-center gap-1 text-xs font-bold text-zinc-500 hover:text-red-700 transition-colors px-1.5 py-1 rounded"
                >
                  <SignOut weight="bold" className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  const accessPanel = document.getElementById('student-access-panel');
                  if (accessPanel) accessPanel.scrollIntoView({ behavior: 'smooth' });
                  else navigate('home');
                }}
                className="text-xs font-bold text-[#780000] hover:text-[#900000] flex items-center gap-1 transition-colors whitespace-nowrap px-1 py-1"
              >
                <span>Student Login</span>
                <ArrowRight weight="bold" className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}


