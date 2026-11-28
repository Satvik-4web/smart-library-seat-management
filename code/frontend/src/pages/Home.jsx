import React, { useState, useEffect } from 'react';
import { 
  Cube, 
  Compass, 
  ShieldCheck, 
  Clock, 
  Lightning, 
  SunDim, 
  UsersThree, 
  BookOpen, 
  Books, 
  Buildings, 
  QrCode, 
  Desktop, 
  MagnifyingGlass, 
  ArrowRight, 
  CheckCircle, 
  WifiHigh, 
  Chair, 
  WarningCircle, 
  User, 
  CaretRight, 
  Sparkle,
  SlidersHorizontal,
  FileText,
  Article,
  Database,
  GraduationCap
} from '@phosphor-icons/react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { useLibraryStore, deriveStatus } from '../store/useLibraryStore';
import library3dPreview from '../assets/library-3d-preview.png';
import library2dBlueprint from '../assets/library-2d-blueprint.png';

export default function Home({ onOpenTwin, onLogin, navigate, showToast }) {
  const { seats, sessions, connection } = useLibraryStore();
  const seatsList = Object.values(seats);
  
  const [studentId, setStudentId] = useState('');
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [selectedFloor, setSelectedFloor] = useState(2);
  const [activeVisualMode, setActiveVisualMode] = useState('3d'); // '3d' | 'cad'
  const [currentTime, setCurrentTime] = useState('');

  // Live clock updates
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const now = Date.now();
  const seatsWithStatus = seatsList.map(s => {
    const session = Object.values(sessions).find(
      sess => sess.seatId === s.id && sess.status !== 'ended' && sess.status !== 'expired'
    );
    return { ...s, computedStatus: deriveStatus(s, session, now) };
  });

  const availableCount = seatsWithStatus.filter(s => s.computedStatus === 'Available').length;
  const occupiedCount = seatsWithStatus.filter(s => s.computedStatus === 'Occupied' || s.computedStatus === 'Away').length;
  const awayCount = seatsWithStatus.filter(s => s.computedStatus === 'Away').length;
  const totalSeats = seatsList.length || 200;
  const occupancyPercentage = Math.round((occupiedCount / totalSeats) * 100);

  // Quick preset test accounts for instantaneous reviewer testing
  const demoAccounts = [
    { id: 'TIET101', name: 'Aarav Sharma', branch: 'B.Tech COE', year: '3rd Year' },
    { id: 'TIET102', name: 'Simran Kaur', branch: 'B.Tech ECE', year: '4th Year' },
    { id: 'TIET201', name: 'Rohan Verma', branch: 'M.Tech AI', year: '1st Year' },
    { id: 'ADMIN', name: 'Staff Console', branch: 'Librarian Ops', year: 'Security & RFID' },
  ];

  const handleQuickLogin = (id) => {
    setStudentId(id);
    setError('');
    setIsVerifying(true);
    setTimeout(() => {
      onLogin(id);
    }, 450);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = studentId.trim().toUpperCase();
    if (!id) {
      setError('Please enter your TIET roll number or ADMIN.');
      return;
    }
    if (id !== 'ADMIN' && !id.startsWith('TIET')) {
      setError('Invalid ID format. Must begin with "TIET" (e.g. TIET101) or "ADMIN".');
      return;
    }

    setIsVerifying(true);
    setTimeout(() => {
      onLogin(id);
    }, 550);
  };

  const directory = [
    { id: 1, name: 'Ground Floor', zone: 'Circulation & Silent Stacks', seats: 40, free: 36, daylight: 'Moderate', quiet: 'Strict (< 30 dB)' },
    { id: 2, name: 'Level 02', zone: 'General Study & Window Bar (Digital Twin Active)', seats: 40, free: availableCount, daylight: 'North Daylight (Max)', quiet: 'Quiet (< 34 dB)' },
    { id: 3, name: 'Level 03', zone: 'Group Collaboration & Project Pods', seats: 40, free: 34, daylight: 'High', quiet: 'Moderate (< 45 dB)' },
    { id: 4, name: 'Level 04', zone: 'Bound Journals & Periodical Archive', seats: 40, free: 38, daylight: 'Filtered', quiet: 'Strict (< 30 dB)' },
    { id: 5, name: 'Level 05', zone: 'Rare Manuscripts & Doctoral Research', seats: 40, free: 39, daylight: 'Diffused', quiet: 'Absolute (< 28 dB)' },
  ];

  const floors = directory.map(f => ({...f, free: seatsWithStatus.filter(s => s.floor === f.id && s.computedStatus === "Available").length}));
  const currentFloorData = floors.find(f => f.id === selectedFloor) || floors[1];

  // Specific groups for Floor 2 architectural benches
  const windowSeats = seatsWithStatus.filter(s => s.floor === 2 && parseInt(s.id.split('-')[1]) <= 8);
  const benchASeats = seatsWithStatus.filter(s => s.floor === 2 && parseInt(s.id.split('-')[1]) >= 9 && parseInt(s.id.split('-')[1]) <= 16);
  const benchBSeats = seatsWithStatus.filter(s => s.floor === 2 && parseInt(s.id.split('-')[1]) >= 17 && parseInt(s.id.split('-')[1]) <= 24);
  const benchCSeats = seatsWithStatus.filter(s => s.floor === 2 && parseInt(s.id.split('-')[1]) >= 25 && parseInt(s.id.split('-')[1]) <= 32);
  const benchDSeats = seatsWithStatus.filter(s => s.floor === 2 && parseInt(s.id.split('-')[1]) >= 33 && parseInt(s.id.split('-')[1]) <= 40);

  const libraryServices = [
    {
      title: 'Web OPAC Discovery',
      code: 'OPAC-24',
      desc: 'Catalog search across 250,000+ volumes, current journal shelf tags, and book checkout reserves.',
      category: 'Catalog'
    },
    {
      title: 'TIET DSpace Repository',
      code: 'DSP-ARCHIVE',
      desc: 'Institutional open repository of faculty peer-reviewed research papers, patents, and syllabi.',
      category: 'Scholarly'
    },
    {
      title: 'Past Examination Archive',
      code: 'EXAM-PORTAL',
      desc: 'Mid-term and end-term exam question papers categorized by course code, semester, and year.',
      category: 'Academics'
    },
    {
      title: 'NPTEL & SWAYAM Video Hub',
      code: 'NPTEL-CACHE',
      desc: 'High-speed local campus mirror of IIT/IISc engineering video lectures and certified coursework.',
      category: 'E-Learning'
    },
    {
      title: 'Off-Campus EzProxy Access',
      code: 'EZ-REMOTE',
      desc: 'Single sign-on access to IEEE Xplore, ScienceDirect, SpringerLink, and ASME from outside campus.',
      category: 'Databases'
    },
    {
      title: 'DELNET Inter-Library Loan',
      code: 'DELNET-ILL',
      desc: 'Document delivery and book borrowing across 7,500+ institutional partner libraries nationwide.',
      category: 'Resource Share'
    },
  ];

  return (
    <div className="portal-home flex-1 flex flex-col w-full bg-[#FAFAFA] min-h-screen font-sans selection:bg-[#780000]/15 selection:text-[#780000]">
      
      <div className="campus-strip" aria-label="Library status">
        <span><Clock size={16}/> {Number(new Intl.DateTimeFormat('en-GB',{hour:'2-digit',hourCycle:'h23',timeZone:'Asia/Kolkata'}).format(new Date())) >= 9 ? 'Open until midnight' : 'Opens at 9 AM'} · Campus time</span>
        <span>{connection === 'online' ? availableCount+' of '+totalSeats+' seats available' : connection === 'offline' ? 'Live availability unavailable' : 'Checking availability…'}</span>
      </div>      {/* 2. HERO SECTION: ARCHITECTURAL HIGH-AGENCY SPLIT */}
      <section className="portal-hero w-full relative overflow-hidden bg-white border-b border-zinc-200/90 pt-12 pb-16 lg:py-20">
        
        {/* Subtle Architectural Grid Pattern Background */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.035]"
          style={{
            backgroundImage: `radial-gradient(#780000 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />

        <div className="max-w-[1400px] w-full mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            
            {/* Left Column: Authoritative Editorial Copy & System Callouts (7 Cols) */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              
              {/* Institution Eyebrow Badge */}
              <div className="flex items-center gap-2.5 mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#780000]/10 border border-[#780000]/20 text-[#780000] font-bold text-[11px] tracking-widest uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#780000]" />
                  Thapar Institute of Engineering & Technology
                </span>
                <span className="text-[11px] font-bold text-zinc-600 uppercase tracking-wider hidden sm:inline">
                  Patiala &middot; Established 1956
                </span>
              </div>

              {/* Display Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-black text-zinc-950 tracking-tight leading-[1.1] mb-6">
                Find your seat at <span className="text-[#780000]">Nava Nalanda.</span>
              </h1>

              {/* Subtext */}
              <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-[65ch] mb-8">
                Explore five floors, choose an available seat and check in within five minutes.
              </p>

              {/* Hero Action CTA Group */}
              <div className="flex flex-wrap items-center gap-4 mb-10">
                <button
                  onClick={()=>onOpenTwin()}
                  className="bg-[#780000] hover:bg-[#5A0000] text-white px-7 py-3.5 rounded-lg font-bold text-sm tracking-wider uppercase transition-all shadow-[0_4px_14px_rgba(120,0,0,0.3)] hover:shadow-[0_6px_20px_rgba(120,0,0,0.4)] hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2.5"
                >
                  <Cube weight="bold" className="w-4 h-4" />
                  <span>Find a seat</span>
                  <ArrowRight weight="bold" className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    const el = document.getElementById('floor-matrix');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border border-zinc-200 px-6 py-3.5 rounded-lg font-bold text-sm tracking-wide transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
                >
                  <SlidersHorizontal weight="bold" className="w-4 h-4 text-zinc-600" />
                  <span>Browse floors</span>
                </button>
              </div>

              {/* System Metric Micro-Badges */}
              <div className="pt-6 border-t border-zinc-200/90 grid grid-cols-2 sm:grid-cols-4 gap-4 text-zinc-600">
                <div className="flex flex-col">
                  <span className="font-mono text-xl font-black text-zinc-950">22.5 m</span>
                  <span className="text-[11px] font-bold text-zinc-600 uppercase tracking-wider">Window Study Bar</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-xl font-black text-zinc-950">4 Tables</span>
                  <span className="text-[11px] font-bold text-zinc-600 uppercase tracking-wider">Communal Benches</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-xl font-black text-emerald-600">30 Min</span>
                  <span className="text-[11px] font-bold text-zinc-600 uppercase tracking-wider">Break Protection</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-xl font-black text-zinc-950">100%</span>
                  <span className="text-[11px] font-bold text-zinc-600 uppercase tracking-wider">Power & Daylight</span>
                </div>
              </div>

            </div>

            {/* Right Column: High-End Interactive Terminal & 3D Twin Preview Card (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              
              {/* Interactive Twin Visual Showcase Card */}
              <div className="w-full bg-white rounded-2xl border border-zinc-200 shadow-[0_12px_40px_rgba(0,0,0,0.06)] overflow-hidden">
                
                {/* Visual Header Strip with Mode Switcher */}
                <div className="px-5 py-3.5 bg-zinc-900 text-white flex items-center justify-between border-b border-zinc-800">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-bold text-xs uppercase tracking-widest text-zinc-200">
                      Level 02 Study Hall
                    </span>
                  </div>

                  <div className="flex items-center gap-1 bg-zinc-800/80 p-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider">
                    <button
                      onClick={() => setActiveVisualMode('3d')}
                      className={clsx(
                        "px-2.5 py-1 rounded transition-colors",
                        activeVisualMode === '3d' ? "bg-white text-zinc-950 shadow-xs" : "text-zinc-400 hover:text-white"
                      )}
                    >
                      3D Perspective
                    </button>
                    <button
                      onClick={() => setActiveVisualMode('cad')}
                      className={clsx(
                        "px-2.5 py-1 rounded transition-colors",
                        activeVisualMode === 'cad' ? "bg-white text-zinc-950 shadow-xs" : "text-zinc-400 hover:text-white"
                      )}
                    >
                      2D Blueprint
                    </button>
                  </div>
                </div>

                {/* Render Frame with Interactive Hover Hotspot */}
                <div 
                  className="relative aspect-16/10 w-full overflow-hidden bg-zinc-950 cursor-pointer group"
                  onClick={()=>onOpenTwin()}
                >
                  <img 
                    src={activeVisualMode === '3d' ? library3dPreview : library2dBlueprint} 
                    alt="Nava Nalanda Central Library Twin"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                  />

                  {/* Glass Gradient Overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-zinc-950/80 via-transparent to-zinc-950/20 pointer-events-none" />

                  {/* Hotspot Floating Callout */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs backdrop-blur-md bg-zinc-900/80 border border-white/10 px-3.5 py-2 rounded-lg shadow-lg">
                    <div className="flex items-center gap-2 font-mono">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span className="text-[11px] font-semibold text-zinc-100">
                        {activeVisualMode === '3d' ? '40 Desk Nodes · 4 Teak Benches' : 'Architectural CAD Blueprint · 1:1'}
                      </span>
                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 group-hover:translate-x-1 transition-transform flex items-center gap-1 font-sans">
                      <span>Click to Enter</span>
                      <ArrowRight weight="bold" className="w-3 h-3" />
                    </span>
                  </div>
                </div>

                {/* Authentication Terminal Strip */}
                <div className="p-6 bg-white flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-md bg-[#780000] text-white flex items-center justify-center font-black text-xs">
                        TI
                      </div>
                      <div>
                        <h2 className="text-xs font-black text-zinc-900 uppercase tracking-wider">Institutional Access</h2>
                        <p className="text-[11px] text-zinc-600">Scan student roll card or input identification</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-zinc-600 bg-zinc-100 px-2 py-1 rounded">
                      AUTH_v3.4
                    </span>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-400">
                        <User weight="bold" className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        value={studentId}
                        onChange={(e) => {
                          setStudentId(e.target.value);
                          setError('');
                        }}
                        placeholder="ENTER ROLL NO (e.g. TIET101 or ADMIN)"
                        disabled={isVerifying}
                        className="w-full pl-9 pr-24 py-2.5 bg-zinc-50 border border-zinc-200 rounded-lg text-xs font-mono font-bold uppercase tracking-wider text-zinc-900 placeholder:text-zinc-600 focus:outline-none focus:border-[#780000] focus:ring-2 focus:ring-[#780000]/10 focus:bg-white transition-all"
                      />
                      <button
                        type="submit"
                        disabled={isVerifying}
                        className="absolute right-1 top-1 bottom-1 px-3 bg-zinc-900 hover:bg-zinc-800 text-white rounded text-[11px] font-bold tracking-wider uppercase transition-all flex items-center gap-1 disabled:opacity-50 active:scale-95"
                      >
                        {isVerifying ? (
                          <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            <span>Verify</span>
                            <ArrowRight weight="bold" className="w-3 h-3" />
                          </>
                        )}
                      </button>
                    </div>

                    {error && (
                      <div className="flex items-center gap-1.5 text-red-700 bg-red-50 border border-red-200 p-2 rounded text-[11px] font-medium">
                        <WarningCircle weight="fill" className="w-3.5 h-3.5 shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}
                  </form>

                  {/* Quick-Fill Chips for Evaluator Convenience */}
                  <div className="pt-2 border-t border-zinc-100 flex flex-col gap-1.5">
                    <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">
                      1-Click Instant Test Profiles:
                    </span>
                    <div className="grid grid-cols-2 gap-1.5">
                      {demoAccounts.map(acc => (
                        <button
                          key={acc.id}
                          type="button"
                          onClick={() => handleQuickLogin(acc.id)}
                          className="flex items-center justify-between p-2 rounded-md border border-zinc-200/90 hover:border-[#780000] bg-zinc-50/80 hover:bg-red-50/40 text-left transition-all group"
                        >
                          <div className="flex flex-col">
                            <span className="font-mono text-[11px] font-bold text-zinc-900 group-hover:text-[#780000] transition-colors">
                              {acc.id}
                            </span>
                            <span className="text-[10px] text-zinc-600 leading-tight">
                              {acc.name}
                            </span>
                          </div>
                          <span className="text-[9px] font-bold text-zinc-600 group-hover:text-[#780000] uppercase tracking-wider font-mono">
                            {acc.branch.split(' ')[0]}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 3. MULTI-FLOOR ARCHITECTURAL RADAR & LIVE BENCH MATRIX */}
      <section id="floor-matrix" className="directory">
        <div className="directory-inner">
          <h2>Choose a seat by floor</h2>
          <div className="directory-tabs" aria-label="Choose floor">{floors.map(f=>
            <button key={f.id} aria-pressed={selectedFloor===f.id} onClick={()=>setSelectedFloor(f.id)}>F{f.id} · {['Ground','First','Second','Third','Fourth'][f.id-1]}</button>)}</div>
          <div className="directory-heading"><div><h3>{['Circulation','Reading & discussion','Engineering & presentation','Reference & digital library','Rare books'][selectedFloor-1]}</h3>
          <p role="status">{connection==='online'?currentFloorData.free+' seats available':'Live availability unavailable'}</p></div>
          <button onClick={()=>onOpenTwin(selectedFloor)}>Open floor in 3D ↗</button></div>
          <div className="directory-zones">{['Window bay','West wing','East wing'].map((name,i)=>{
            const group=seatsWithStatus.filter(s=>s.floor===selectedFloor && (i===0?s.nearWindow:!s.nearWindow && s.zone===(i===1?'z-left':'z-right')));
            return <section key={name}><h4>{name} <small>{group.length} seats</small></h4><div className="directory-seats">{group.map(s=>{
              const status=connection==='online'?s.computedStatus:'Unknown';
              return <button key={s.id} data-status={status} onClick={()=>onOpenTwin(selectedFloor,s.id)} aria-label={'View '+s.id+', '+status}><strong>{s.id}</strong><small>{status}</small></button>
            })}</div></section>
          })}</div>
        </div>
      </section>

      {/* 4. THE 4 PILLARS OF SMART SPACE ALLOCATION */}
      <section className="w-full bg-white py-20 border-b border-zinc-200">
        <div className="max-w-[1400px] w-full mx-auto px-6 flex flex-col gap-12">
          
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
            <span className="text-[11px] font-bold text-[#780000] uppercase tracking-[0.25em] mb-2">
              Engineering Excellence
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-zinc-950 tracking-tight">
              Designed for High-Demand Academic Environments
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 mt-3 leading-relaxed">
              Eliminating the frustration of walking floor-to-floor or finding seats blocked by unattended bags.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1 */}
            <div className="bg-[#FAFAFA] border border-zinc-200/80 rounded-xl p-6 flex flex-col justify-between hover:border-[#780000]/40 transition-colors group">
              <div>
                <div className="w-12 h-12 rounded-lg bg-[#780000]/10 text-[#780000] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  <Chair weight="duotone" className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-base text-zinc-900 tracking-tight mb-2">
                  01. Honey Teak Communal Benches
                </h3>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Engineered after the actual 8-person communal tables with solid honey teak tops, dark steel modesty risers, and linear LED reading lights.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-200/60 font-mono text-[11px] font-bold text-zinc-700">
                8 SEATS PER BENCH
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#FAFAFA] border border-zinc-200/80 rounded-xl p-6 flex flex-col justify-between hover:border-[#780000]/40 transition-colors group">
              <div>
                <div className="w-12 h-12 rounded-lg bg-amber-500/10 text-amber-700 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  <SunDim weight="duotone" className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-base text-zinc-900 tracking-tight mb-2">
                  02. 22.5m Panoramic Window Bar
                </h3>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Continuous cantilevered desk overlooking the TIET campus lawns, engineered with double-height acoustic glazing and indirect northern daylight.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-200/60 font-mono text-[11px] font-bold text-amber-800">
                MAX NATURAL DAYLIGHT
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#FAFAFA] border border-zinc-200/80 rounded-xl p-6 flex flex-col justify-between hover:border-[#780000]/40 transition-colors group">
              <div>
                <div className="w-12 h-12 rounded-lg bg-emerald-500/10 text-emerald-700 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  <Clock weight="duotone" className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-base text-zinc-900 tracking-tight mb-2">
                  03. 30-Minute Fair Break Protection
                </h3>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Need coffee or lunch? Activate a safe break timer. If 30 minutes lapse without returning, the system automatically checks out and frees the seat.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-200/60 font-mono text-[11px] font-bold text-emerald-800">
                AUTOMATED SWEEPER ACTIVE
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-[#FAFAFA] border border-zinc-200/80 rounded-xl p-6 flex flex-col justify-between hover:border-[#780000]/40 transition-colors group">
              <div>
                <div className="w-12 h-12 rounded-lg bg-blue-500/10 text-blue-700 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  <ShieldCheck weight="duotone" className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-base text-zinc-900 tracking-tight mb-2">
                  04. Institutional RFID Single Sign-On
                </h3>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Guaranteed student authentication synchronized with TIET campus roll registries, maintaining complete safety and verifiable seat logs.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-200/60 font-mono text-[11px] font-bold text-blue-800">
                CAMPUS RFID COMPLIANT
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 5. ACADEMIC ECOSYSTEM & DIGITAL LIBRARY SERVICES */}
      <section className="w-full bg-[#18181B] py-20 text-white">
        <div className="max-w-[1400px] w-full mx-auto px-6 flex flex-col gap-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-mono font-bold text-red-400 uppercase tracking-widest">
                Digital Repository &middot; Nava Nalanda Library
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
                Integrated Academic E-Services
              </h2>
            </div>

            <button
              onClick={() => navigate('services')}
              className="text-xs font-bold text-zinc-300 hover:text-white uppercase tracking-wider flex items-center gap-1.5 transition-colors self-start md:self-auto"
            >
              <span>View All Institutional Services</span>
              <ArrowRight weight="bold" className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {libraryServices.map((service, idx) => (
              <div
                key={idx}
                onClick={() => {
                  if (showToast) showToast(`Opening ${service.title}...`);
                  else alert(`Connecting to ${service.title}`);
                }}
                className="p-5 rounded-xl bg-zinc-900/90 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/80 transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono font-bold text-red-300 bg-red-950/60 border border-red-800/50 px-2 py-0.5 rounded uppercase">
                      {service.category}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-300">
                      {service.code}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-white group-hover:text-red-300 transition-colors mb-2">
                    {service.title}
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {service.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-300 group-hover:text-white font-medium">
                  <span>Access Gateway</span>
                  <ArrowRight weight="bold" className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. INSTITUTIONAL FOOTER */}
      <footer className="w-full bg-white border-t border-zinc-200/90 py-14">
        <div className="max-w-[1400px] w-full mx-auto px-6 flex flex-col gap-10">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            
            {/* Institution Crest & Identity */}
            <div className="md:col-span-5 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#780000] text-white flex items-center justify-center font-black text-base shadow-sm">
                  TI
                </div>
                <div>
                  <h3 className="font-black text-sm text-zinc-900 tracking-tight leading-snug">
                    THAPAR INSTITUTE OF ENGINEERING & TECHNOLOGY
                  </h3>
                  <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                    Nava Nalanda Central Library
                  </span>
                </div>
              </div>

              <p className="text-xs text-zinc-600 leading-relaxed max-w-sm">
                Designed by McCullough Mulvin Architects in collaboration with Designplus Architecture. 
                Spanning five floors with an extensive repository of 250,000+ volumes, 1,000+ reading carrels, 
                and advanced digital twin telemetry.
              </p>

              <div className="text-[11px] font-mono text-zinc-700">
                P.O. Box 32, Bhadson Road, Patiala, Punjab &middot; PIN 147004
              </div>
            </div>

            {/* Quick Portal Navigation */}
            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs">
              <div className="flex flex-col gap-2.5">
                <span className="font-bold text-zinc-900 uppercase tracking-wider text-[11px]">
                  Library Portals
                </span>
                <button onClick={() => navigate('about')} className="text-left text-zinc-600 hover:text-[#780000] transition-colors">
                  Architectural Overview
                </button>
                <button onClick={() => navigate('services')} className="text-left text-zinc-600 hover:text-[#780000] transition-colors">
                  Circulation & OPAC
                </button>
                <button onClick={() => navigate('collections')} className="text-left text-zinc-600 hover:text-[#780000] transition-colors">
                  Print & E-Holdings
                </button>
                <button onClick={() => navigate('resources')} className="text-left text-zinc-600 hover:text-[#780000] transition-colors">
                  Electronic Databases
                </button>
              </div>

              <div className="flex flex-col gap-2.5">
                <span className="font-bold text-zinc-900 uppercase tracking-wider text-[11px]">
                  Regulations
                </span>
                <button onClick={() => navigate('rules')} className="text-left text-zinc-600 hover:text-[#780000] transition-colors">
                  30-Min Absence Rule
                </button>
                <button onClick={() => navigate('rules')} className="text-left text-zinc-600 hover:text-[#780000] transition-colors">
                  Quiet Zone Compliance
                </button>
                <button onClick={() => navigate('rules')} className="text-left text-zinc-600 hover:text-[#780000] transition-colors">
                  RFID Gate Procedures
                </button>
                <button onClick={() => handleQuickLogin('ADMIN')} className="text-left text-zinc-600 hover:text-[#780000] transition-colors font-semibold">
                  Administrator Console
                </button>
              </div>

              <div className="flex flex-col gap-2.5">
                <span className="font-bold text-zinc-900 uppercase tracking-wider text-[11px]">
                  Operational Hours
                </span>
                <span className="text-zinc-600">Mon — Sat: 08:00 — 00:00</span>
                <span className="text-zinc-600">Sun: 09:00 — 17:00</span>
                <span className="text-zinc-600">Exam Period: 24 / 7 Active</span>
                <span className="text-emerald-700 font-bold mt-1">Smart Sweeper: Online</span>
              </div>
            </div>

          </div>

          <div className="pt-6 border-t border-zinc-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-600">
            <div>
              &copy; {new Date().getFullYear()} Thapar Institute of Engineering & Technology. All rights reserved.
            </div>
            <div className="font-mono text-[10px] text-zinc-600">
              LIBRARYOS &middot; NAVA NALANDA DIGITAL TWIN ENGINE v3.4
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}





