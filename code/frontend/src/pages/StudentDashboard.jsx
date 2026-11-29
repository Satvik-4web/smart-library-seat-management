import BookFinder from '../components/BookFinder';
import FloorChat from '../components/FloorChat';
import React, { useState, useEffect, useMemo, Suspense } from 'react';
import clsx from 'clsx';
import { 
  SignOut, 
  Crosshair, 
  PresentationChart, 
  List, 
  Clock, 
  Chair, 
  Info,
  Plug, 
  Sun, 
  ShieldCheck, 
  CheckCircle, 
  Cube, 
  Compass, 
  ArrowSquareOut, 
  CaretDown, CaretRight, 
  X,
  Funnel,
  Sparkle
} from '@phosphor-icons/react';
import { useLibraryStore, deriveStatus } from '../store/useLibraryStore';

import InteractiveSeatMap from '../components/InteractiveSeatMap';

function LiveDuration({ startTime }) {
  const [val, setVal] = useState('');
  useEffect(() => {
    const update = () => {
      const mins = Math.floor((Date.now() - startTime) / 60000);
      setVal(`${Math.floor(mins / 60)}h ${mins % 60}m`);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [startTime]);
  return <span className="font-bold text-emerald-700">{val || 'Just now'}</span>;
}

function BreakCountdown({ breakEndTime }) {
  const [val, setVal] = useState('');
  useEffect(() => {
    const update = () => {
      const left = Math.max(0, breakEndTime - Date.now());
      const m = Math.floor(left / 60000);
      const s = Math.floor((left % 60000) / 1000);
      setVal(`${m}:${s.toString().padStart(2, '0')}`);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [breakEndTime]);
  return <span className="font-mono font-bold text-amber-700">{val || '0:00'}</span>;
}

export default function StudentDashboard({ entrance, consumeEntrance, navigate, studentId, showToast }) {
  const store = useLibraryStore();
  const now = Date.now();

  const currentUserId = studentId || 'TIET101';
  const sessions = store.sessions;
  
  // Find current user's active session
  const mySession = useMemo(() => {
    return Object.values(sessions).find(
      s => s.studentId === currentUserId && ['reserved','checked_in','on_break'].includes(s.status)
    );
  }, [sessions, currentUserId]);

  // Re-derive status for all seats
  const enrichedSeats = useMemo(() => {
    return Object.values(store.seats).map(s => ({
      ...s,
      status: deriveStatus(s, store.sessions[s.id], now)
    }));
  }, [store.seats, store.sessions, now]);

  const activeFloorSeats = enrichedSeats.filter(s => s.floor === store.activeFloor);
  const availableCount = activeFloorSeats.filter(s => s.status === 'Available').length;
  const occupiedTotal = enrichedSeats.length - enrichedSeats.filter(s => s.status === 'Available').length;
  const occupancyPercent = Math.round((occupiedTotal / (enrichedSeats.length || 1)) * 100);

  const selectedSeat = enrichedSeats.find(s => s.id === store.selectedSeatId);
  
  // Booking & UI state
  const [selectedDuration, setSelectedDuration] = useState(120);
  const [cameraPreset, setCameraPreset] = useState('iso');
  const [presetNonce, setPresetNonce] = useState(0);
  const [mobileFloorOpen, setMobileFloorOpen] = useState(false);
  const [zoneFilter, setZoneFilter] = useState('all');

  // Expose test hooks for automated verification
  useEffect(() => {
    window.__selectSeat = (id) => store.actions.selectSeat(id);
    window.__setView = (v) => store.actions.setView(v);
    window.__setActiveFloor = (f) => store.actions.setActiveFloor(f);
    window.__setZoneFilter = (z) => setZoneFilter(z);
    return () => {
      delete window.__selectSeat;
      delete window.__setView;
      delete window.__setActiveFloor;
      delete window.__setZoneFilter;
    };
  }, [store.actions]);

  // Filter seats by zone if selected
  const displayedSeats = useMemo(() => {
    if (zoneFilter === 'window') return activeFloorSeats.filter(s => s.nearWindow);
    if (zoneFilter === 'silent') return activeFloorSeats.filter(s => s.zone === 'z-left');
    if (zoneFilter === 'digital') return activeFloorSeats.filter(s => s.zone === 'z-right');
    if (zoneFilter === 'available') return activeFloorSeats.filter(s => s.status === 'Available');
    return activeFloorSeats;
  }, [activeFloorSeats, zoneFilter]);

  // Auto-clear selection if switching floor
  useEffect(() => {
    if (selectedSeat && selectedSeat.floor !== store.activeFloor) {
      store.actions.selectSeat(null);
    }
  }, [store.activeFloor, selectedSeat, store.actions]);

  const [busy,setBusy] = useState(false);
  async function command(action, message, seatId = selectedSeat?.id || '') {
    if (busy) return; setBusy(true);
    try {
      await store.actions.command(action, {studentId:currentUserId, seatId, sessionId:mySession?.id || '', durationMin:selectedDuration});
      showToast(message);
    } catch (error) { showToast(error.message, 'error'); } finally {setBusy(false);}
  }
  const handleBooking = () => command('book','Seat held. Check in within five minutes.');
  const handleStartBreak = () => command('break','Your 30-minute break has started.');
  const handleEndBreak = () => command('resume','Welcome back.');
  const handleEndSession = () => command('checkout','Seat released.');
  const [chatOpen,setChatOpen] = useState(false);
  const [finder,setFinder] = useState(false);
  const [windowOnly,setWindowOnly] = useState(false);
  const [powerOnly,setPowerOnly] = useState(false);
  const matches = activeFloorSeats.filter(s => s.status === 'Available' && (!windowOnly || s.nearWindow) && (!powerOnly || s.hasPower));
  const [replay,setReplay] = useState(0);
  const [bookFinder, setBookFinder] = useState(false);
  const [book, setBook] = useState(null);
  function locateBook(item) {
    store.actions.selectSeat(null);
    store.actions.setActiveFloor(item.floor);
    store.actions.setView('3d');
    setBook({...item});
    setBookFinder(false);
  }
  const triggerCamera = (preset) => {
    setBook(null);
    setCameraPreset(preset);
    setPresetNonce(prev => prev + 1);
  };

  const floorNames = {1: 'Ground · Circulation', 2: 'First · Reading & Discussion', 3: 'Second · Engineering & Presentation', 4: 'Third · Reference & Digital Library', 5: 'Fourth · Rare Books'};

  return (
    <div className="w-full flex-1 overflow-hidden bg-[#FAF7F2] flex flex-col font-sans select-none">
      
      {/* ========================================================
          1. SLEEK INSTITUTIONAL HEADER (Formally Clean & Modern)
         ======================================================== */}
      <header className="booking-masthead h-16 shrink-0 bg-white/95 backdrop-blur-xl border-b border-zinc-200/80 px-4 md:px-6 flex items-center justify-between z-30 shadow-xs">
        
        {/* Left: Brand & Institution Identity */}
        <div className="flex items-center gap-3 md:gap-4">
          <button 
            onClick={() => navigate('home')}
            className="flex items-center gap-2.5 md:gap-3 group text-left transition-transform active:scale-95"
            title="Return to Portal"
          >
            <div className="w-9 h-9 rounded-xl bg-[#780000] flex items-center justify-center text-white shadow-xs group-hover:bg-[#900000] transition-colors shrink-0">
              <span className="font-black text-sm tracking-tighter">TI</span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 md:gap-2">
                <span className="font-black text-sm md:text-base tracking-tight text-zinc-900 group-hover:text-[#780000] transition-colors">
                  LibraryOS
                </span>
                <span className="text-[9px] md:text-[10px] font-black uppercase px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-600 border border-zinc-200">
                  v3.3
                </span>
              </div>
              <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-wider text-zinc-400 truncate max-w-[140px] sm:max-w-none">
                Nava Nalanda Central Library
              </span>
            </div>
          </button>

          <div className="h-6 w-px bg-zinc-200 hidden sm:block" />

          {/* Live Campus Telemetry Pill */}
          <div className="hidden lg:flex items-center gap-3 bg-zinc-50 border border-zinc-200/80 px-3.5 py-1.5 rounded-full shadow-inner">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-zinc-700 font-mono">
                {occupiedTotal} / {enrichedSeats.length} SEATS OCCUPIED
              </span>
            </div>
            <div className="w-16 h-1.5 bg-zinc-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#780000] rounded-full transition-all duration-500" 
                style={{ width: `${occupancyPercent}%` }} 
              />
            </div>
            <span className="text-[11px] font-bold text-zinc-500 font-mono">
              {occupancyPercent}%
            </span>
          </div>
        </div>

        {/* Right: Student Profile & Navigation */}
        <div className="flex items-center gap-2 md:gap-3">
          <button
            onClick={() => navigate('home')}
            className="hidden md:flex items-center gap-1.5 text-xs font-bold text-zinc-600 hover:text-zinc-900 px-3 py-1.5 rounded-lg hover:bg-zinc-100 transition-colors"
          >
            <ArrowSquareOut className="w-4 h-4" />
            <span>Library Portal</span>
          </button>

          {/* User Badge */}
          <div className="flex items-center gap-2 bg-zinc-100/90 border border-zinc-200 px-2.5 py-1 md:px-3 md:py-1.5 rounded-xl">
            <div className="w-5 h-5 md:w-6 md:h-6 rounded-lg bg-[#780000]/10 text-[#780000] font-black text-xs flex items-center justify-center">
              {currentUserId.slice(0, 2)}
            </div>
            <span className="text-xs font-black tracking-wide text-zinc-800 font-mono">
              {currentUserId}
            </span>
            {mySession && (
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" title="Active Booking" />
            )}
          </div>

          {/* Logout Button */}
          <button 
            onClick={() => navigate('home')}
            className="p-1.5 md:p-2 hover:bg-red-50 text-zinc-500 hover:text-red-700 rounded-xl transition-all"
            title="Logout"
          >
            <SignOut weight="bold" className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* ========================================================
          2. CANVAS WORKSPACE + FLOATING HUD OVERLAYS
         ======================================================== */}
      <div className="flex-1 relative min-h-[480px] flex overflow-hidden">
        
        {/* Main 3D Canvas Area */}
        <div className="flex-1 relative overflow-hidden bg-gradient-to-b from-[#FBF9F5] to-[#EFEAE1]">
          
          <Suspense fallback={
            <div className="absolute inset-0 flex items-center justify-center bg-[#FAF7F2]">
              <div className="flex flex-col items-center gap-3">
                <div className="w-9 h-9 border-3 border-[#780000] border-t-transparent rounded-full animate-spin" />
                <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">
                  Initializing Architectural Engine...
                </span>
              </div>
            </div>
          }>
            <InteractiveSeatMap book={book?.floor === store.activeFloor ? book : null} key={replay} entrance={entrance || (replay > 0 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches)} consumeEntrance={consumeEntrance} floor={store.activeFloor} 
              seats={displayedSeats} 
              selectedSeatId={store.selectedSeatId}
              bookingBlocked={mySession ? 'Release ' + mySession.seatId + ' first' : busy ? 'Saving…' : store.connection !== 'online' ? 'Offline' : ''}
              onReserveSeat={id => {
                store.actions.selectSeat(id);
                command('book', id + ' held. Check in within five minutes.', id);
              }}
              onBookSeat={id => {
                store.actions.selectSeat(id);
                command('book-now', 'Checked in at ' + id + '.', id);
              }}
              onSelectSeat={id => {setBook(null);store.actions.selectSeat(id)}}
              viewMode={store.view}
              cameraPreset={cameraPreset}
              presetNonce={presetNonce}
            />
          </Suspense>

          {/* ----------------------------------------------------
              HUD 1: VIEW TABS (Top Left Floating Segmented Dock)
             ---------------------------------------------------- */}
          <div className="seat-tools absolute top-3 left-3 md:top-4 md:left-4 flex flex-col gap-2 z-20">
            <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-white/80 p-1 md:p-1.5 flex gap-1">
              {[
                { id: '3d', label: '3D Twin', short: '3D', icon: Cube },
                { id: '2d', label: '2D Plan', short: '2D', icon: PresentationChart },
                { id: 'list', label: 'Roster', short: 'List', icon: List }
              ].map(tab => {
                const Icon = tab.icon;
                const isActive = store.view === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {setBook(null);store.actions.setView(tab.id)}}
                    className={clsx(
                      "px-2.5 md:px-3.5 py-1.5 md:py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-200",
                      isActive 
                        ? "bg-[#780000] text-white shadow-sm shadow-red-900/20 scale-[1.02]" 
                        : "text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100/60"
                    )}
                  >
                    <Icon weight={isActive ? 'fill' : 'bold'} className="w-3.5 h-3.5 md:w-4 md:h-4" />
                    <span className="hidden sm:inline">{tab.label}</span>
                    <span className="sm:hidden">{tab.short}</span>
                  </button>
                );
              })}
            </div>

            <div className="finder-tools pointer-events-auto">
              <button className="finder-trigger" aria-expanded={finder} onClick={()=>{setBookFinder(false);setFinder(!finder);setChatOpen(false)}}><Chair size={17}/> Find a seat</button>
              <button onClick={()=>{setBook(null);setBookFinder(false);store.actions.selectSeat(null);store.actions.setActiveFloor(1);store.actions.setView('3d');setPresetNonce(0);setReplay(n=>n+1)}}>Replay entrance</button>
              <button aria-expanded={chatOpen} onClick={()=>{setBookFinder(false);setChatOpen(!chatOpen);setFinder(false)}}>Floor chat</button>
              <button aria-haspopup="dialog" onClick={()=>{setFinder(false);setChatOpen(false);setBookFinder(true)}}>Find a book</button>
              {bookFinder && <BookFinder onClose={()=>setBookFinder(false)} onLocate={locateBook} floorNames={floorNames}/>}
              {chatOpen && <FloorChat key={store.activeFloor} floor={store.activeFloor} studentId={currentUserId} close={()=>setChatOpen(false)}/>}
              {finder && <section className="seat-finder" aria-label="Seat finder" onKeyDown={e=>{if(e.key==='Escape') {setFinder(false);document.querySelector('.finder-trigger')?.focus()}}}>
                <header><div><small>{floorNames[store.activeFloor]}</small><h2>Find a seat</h2></div><button aria-label="Close seat finder" onClick={()=>setFinder(false)}><X size={18}/></button></header>
                <div className="finder-options">
                  <button aria-pressed={windowOnly} onClick={()=>setWindowOnly(!windowOnly)}><Sun size={16}/> Window seat</button>
                  <button aria-pressed={powerOnly} onClick={()=>setPowerOnly(!powerOnly)}><Plug size={16}/> Power outlet</button>
                </div>
                <p className="finder-count" role="status">{matches.length} available {matches.length===1?'seat':'seats'}{matches.length>3?' · Showing 3':''}</p>
                {matches.slice(0,3).map(seat=><button className="finder-result" key={seat.id} aria-label={'View seat '+seat.id+' on map'} onClick={()=>{setZoneFilter('all');store.actions.setView('3d');triggerCamera('focus');store.actions.selectSeat(seat.id);setFinder(false)}}>
                  <span className="finder-chair"><Chair size={21}/></span><span><strong>{seat.id}</strong><small>{seat.nearWindow?'Window bay':seat.zone==='z-left'?'West wing':'East wing'}{seat.hasPower?' · Power outlet':''}</small></span><CaretRight size={16}/>
                </button>)}
                {!matches.length && <p className="finder-empty">{windowOnly||powerOnly?<button onClick={()=>{setPowerOnly(false);setWindowOnly(false)}}>Clear preferences</button>:'Choose another floor to see available seats.'}</p>}
              </section>}
            </div>
            <div className="hidden sm:flex items-center gap-1 bg-white/85 backdrop-blur-xl rounded-xl border border-white/80 p-1 shadow-xs">
              {[
                { id: 'all', label: 'All Seats' },
                { id: 'window', label: 'Window Bay' },
                { id: 'silent', label: 'Silent Stacks' },
                { id: 'available', label: 'Available Only' }
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => setZoneFilter(f.id)}
                  className={clsx(
                    "px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-wider transition-all",
                    zoneFilter === f.id
                      ? "bg-zinc-900 text-white shadow-xs"
                      : "text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100/70"
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* ----------------------------------------------------
              HUD 2: FLOOR SELECTOR & TELEMETRY (Top Right HUD)
             ---------------------------------------------------- */}
          <div className={clsx(
            "floor-tools absolute top-3 md:top-4 z-20 transition-all duration-200",
            (selectedSeat || mySession) ? "right-3 md:right-[404px]" : "right-3 md:right-4"
          )}>
            
            {/* Mobile Compact Trigger Pill */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileFloorOpen(!mobileFloorOpen)}
                className="bg-white/95 backdrop-blur-xl rounded-xl shadow-md border border-white/90 px-3 py-2 flex items-center gap-2 text-xs font-black text-zinc-800"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>F{store.activeFloor} • {availableCount} Free</span>
                <CaretDown className="w-3 h-3 text-zinc-500" />
              </button>
            </div>

            {/* Desktop Full Card / Mobile Dropdown */}
            <div className={clsx(
              "bg-white/95 backdrop-blur-xl rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-white/90 p-4 transition-all duration-200",
              mobileFloorOpen ? "block absolute right-0 top-11 w-64 shadow-2xl" : "hidden md:block w-72"
            )}>
              <div className="flex justify-between items-start mb-3">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#780000]">
                    Level Selection
                  </span>
                  <h3 className="font-black text-zinc-900 text-sm tracking-tight">
                    {floorNames[store.activeFloor] || `Floor ${store.activeFloor}`}
                  </h3>
                </div>
                <span className="text-[11px] font-black px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 font-mono">
                  {availableCount} Free
                </span>
              </div>
              
              {/* Floor Buttons F1 - F5 */}
              <div className="grid grid-cols-5 gap-1.5 mb-3.5">
                {[1, 2, 3, 4, 5].map(f => {
                  const isActive = store.activeFloor === f;
                  return (
                    <button
                      key={f}
                      onClick={() => {
                        setBook(null);
                        store.actions.setActiveFloor(f);
                        setMobileFloorOpen(false);
                      }}
                      className={clsx(
                        "py-2 rounded-xl text-xs font-black transition-all duration-150 flex flex-col items-center gap-0.5",
                        isActive 
                          ? "bg-[#780000] text-white shadow-sm ring-2 ring-[#780000]/30 scale-105" 
                          : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80 hover:text-zinc-900"
                      )}
                    >
                      <span>F{f}</span>
                    </button>
                  );
                })}
              </div>

              {/* Quick Metrics Bar */}
              <div className="flex items-center justify-between border-t border-zinc-100 pt-2.5 text-[11px] font-medium text-zinc-500">
                <span className="flex items-center gap-1">
                  <Plug className="w-3.5 h-3.5 text-amber-500" weight="fill" /> 100% Power
                </span>
                <span className="flex items-center gap-1">
                  <Sun className="w-3.5 h-3.5 text-sky-500" weight="fill" /> Daylight Bay
                </span>
                <span className="font-mono font-bold text-zinc-700">
                  {activeFloorSeats.length} Seats
                </span>
              </div>
            </div>
          </div>

          {/* ----------------------------------------------------
              HUD 3: STATUS LEGEND (Bottom Left Pill Dock)
             ---------------------------------------------------- */}
          <div className="absolute bottom-3 left-3 md:bottom-4 md:left-4 bg-white/95 backdrop-blur-xl rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-white/80 px-3 md:px-4 py-2 md:py-2.5 flex items-center gap-3 md:gap-4 z-20 max-w-[calc(100vw-80px)] overflow-x-auto">
            {[
              { label: 'Available', color: 'bg-emerald-500', pulse: true },
              { label: 'Occupied', color: 'bg-red-500' },
              { label: 'Away (30m)', color: 'bg-amber-500', pulse: true },
              { label: 'Reserved', color: 'bg-blue-500' },
              { label: 'Service', color: 'bg-zinc-400' }
            ].map(l => (
              <div key={l.label} className="flex items-center gap-1.5 md:gap-2 shrink-0">
                <div className={clsx("w-2 md:w-2.5 h-2 md:h-2.5 rounded-full", l.color, l.pulse && "animate-pulse")} />
                <span className="text-[10px] md:text-[11px] font-extrabold text-zinc-700 tracking-wide whitespace-nowrap">{l.label}</span>
              </div>
            ))}
          </div>

          {/* ----------------------------------------------------
              HUD 4: INTERACTIVE CAMERA CONTROLS (Bottom Right)
             ---------------------------------------------------- */}
          {store.view === '3d' && (
            <div className={clsx(
              "absolute bottom-3 md:bottom-4 flex flex-col gap-2 z-20 transition-all duration-200",
              (selectedSeat || mySession) ? "right-3 md:right-[404px]" : "right-3 md:right-4"
            )}>
              <button 
                onClick={() => triggerCamera('reset')}
                className="w-10 h-10 md:w-11 md:h-11 bg-white/95 backdrop-blur-xl rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.08)] border border-white flex items-center justify-center text-zinc-700 hover:text-zinc-900 hover:bg-white hover:scale-105 active:scale-95 transition-all"
                title="Reset Camera View"
              >
                <Crosshair weight="bold" className="w-4 h-4 md:w-5 md:h-5 text-[#780000]" />
              </button>
              <button 
                onClick={() => triggerCamera('top')}
                className={clsx(
                  "w-10 h-10 md:w-11 md:h-11 backdrop-blur-xl rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.08)] border border-white flex items-center justify-center font-black text-xs uppercase tracking-wider transition-all",
                  cameraPreset === 'top' ? "bg-[#780000] text-white" : "bg-white/95 text-zinc-700 hover:bg-white hover:scale-105"
                )}
                title="Top-Down Plan View"
              >
                <Compass weight="bold" className="w-4 h-4 md:w-5 md:h-5" />
              </button>
              <button 
                onClick={() => triggerCamera('iso')}
                className={clsx(
                  "w-10 h-10 md:w-11 md:h-11 backdrop-blur-xl rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.08)] border border-white flex items-center justify-center font-black text-xs uppercase tracking-wider transition-all",
                  cameraPreset === 'iso' ? "bg-[#780000] text-white" : "bg-white/95 text-zinc-700 hover:bg-white hover:scale-105"
                )}
                title="Cinematic Isometric 3D View"
              >
                <Cube weight="bold" className="w-4 h-4 md:w-5 md:h-5" />
              </button>
            </div>
          )}

        </div>

        {/* ========================================================
            3. RIGHT DOCKED SEAT COMMAND CENTER (Floating Overlay Drawer)
           ======================================================== */}
        {(selectedSeat || mySession) && (
          <aside className="booking-drawer fixed inset-x-0 bottom-0 md:absolute md:inset-y-0 md:right-0 md:left-auto md:w-96 max-h-[85vh] md:max-h-none bg-white/95 backdrop-blur-2xl border-t md:border-t-0 md:border-l border-zinc-200/90 shadow-2xl flex flex-col z-30 overflow-y-auto rounded-t-3xl md:rounded-none animate-in slide-in-from-bottom md:slide-in-from-right duration-200">
            <div className="p-5 md:p-6 flex flex-col h-full justify-between">
              
              {/* --- SCENARIO A: ACTIVE BOOKING SESSION --- */}
              {mySession && (!selectedSeat || selectedSeat.id === mySession.seatId) ? (
                <div className="flex flex-col">
                  {/* Top Status */}
                  <div className="flex items-center justify-between mb-4 md:mb-6">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#780000]">
                      Active Live Session
                    </span>
                    <span className={clsx(
                      "text-xs font-bold uppercase px-2.5 py-1 rounded-full flex items-center gap-1.5",
                      mySession.status === 'checked_in' ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                    )}>
                      <span className={clsx("w-2 h-2 rounded-full", mySession.status === 'checked_in' ? "bg-emerald-500 animate-pulse" : "bg-amber-500")} />
                      {mySession.status === 'checked_in' ? 'Seated' : mySession.status === 'reserved' ? 'Reserved' : 'Away on Break'}
                    </span>
                  </div>

                  {/* Seat Hero Emblem */}
                  <div className="flex flex-col items-center text-center p-5 md:p-6 bg-zinc-50 rounded-2xl border border-zinc-200/80 mb-5">
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-[#780000] text-white flex items-center justify-center shadow-md mb-2.5">
                      <Chair weight="fill" className="w-7 h-7 md:w-8 md:h-8" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black text-zinc-900 tracking-tight">{mySession.seatId}</h2>
                    <span className="text-xs text-zinc-500 font-medium mt-1">{floorNames[store.seats[mySession.seatId]?.floor]}</span>
                  </div>

                  {/* Time Counters Card */}
                  <div className="bg-white border border-zinc-200 rounded-2xl p-4 shadow-xs mb-5 space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-500 font-medium">Session Started</span>
                      <span className="font-bold text-zinc-800 font-mono">
                        {new Date(mySession.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-500 font-medium">Active Duration</span>
                      <LiveDuration startTime={mySession.startTime} />
                    </div>

                    {mySession.status === 'on_break' && (
                      <div className="flex justify-between items-center text-xs pt-2 border-t border-zinc-100">
                        <span className="text-amber-700 font-bold flex items-center gap-1">
                          <Clock weight="fill" className="w-3.5 h-3.5" /> Break Time Remaining
                        </span>
                        <BreakCountdown breakEndTime={mySession.breakEndsAt} />
                      </div>
                    )}
                  </div>

                  {/* Session Action Controls */}
                  <div className="space-y-2.5">
                    {mySession.status === 'reserved' ? <button className='p-3 bg-white rounded-lg' onClick={()=>command('checkin','Checked in')}>Check in at seat · <BreakCountdown breakEndTime={mySession.holdEndsAt}/></button> : mySession.status === 'checked_in' ? (
                      <button
                        onClick={handleStartBreak}
                        className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm active:scale-98"
                      >
                        <Clock weight="bold" className="w-4 h-4" />
                        <span>Step Away (30-Min Break)</span>
                      </button>
                    ) : (
                      <button
                        onClick={handleEndBreak}
                        className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm active:scale-98"
                      >
                        <CheckCircle weight="bold" className="w-4 h-4" />
                        <span>I am Back (Resume Study)</span>
                      </button>
                    )}

                    <button
                      onClick={handleEndSession}
                      className="w-full py-3 px-4 rounded-xl border-2 border-red-200 text-red-700 hover:bg-red-50 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                    >
                      <span>Check Out & Release Seat</span>
                    </button>
                  </div>
                </div>
              ) : selectedSeat ? (
                /* --- SCENARIO B: INSPECTED SEAT DETAILS & BOOKING --- */
                <div className="flex flex-col">
                  {/* Top Bar with Close */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#780000]">
                      Seat Details
                    </span>
                    <button 
                      onClick={() => store.actions.selectSeat(null)}
                      className="p-1 text-zinc-400 hover:text-zinc-700 rounded-lg hover:bg-zinc-100"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Seat ID Card */}
                  <div className="flex items-start justify-between p-4 md:p-5 bg-zinc-50 rounded-2xl border border-zinc-200/80 mb-4 md:mb-5">
                    <div>
                      <h2 className="text-2xl md:text-3xl font-black text-zinc-900 tracking-tight mb-1">
                        {selectedSeat.id}
                      </h2>
                      <span className="text-xs text-zinc-500 font-medium">
                        {selectedSeat.nearWindow ? 'North Window Bay • Panoramic Daylight' : selectedSeat.zone === 'z-left' ? 'West Wing • Silent Academic Study' : 'East Wing • Digital Stacks'}
                      </span>
                    </div>

                    <span className={clsx(
                      "text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full",
                      selectedSeat.status === 'Available' ? "bg-emerald-100 text-emerald-800" :
                      selectedSeat.status === 'Occupied' ? "bg-red-100 text-red-800" :
                      selectedSeat.status === 'Away' ? "bg-amber-100 text-amber-800" : "bg-zinc-100 text-zinc-800"
                    )}>
                      {selectedSeat.status}
                    </span>
                  </div>

                  {/* Amenities Specs Grid */}
                  <div className="grid grid-cols-2 gap-2 mb-4 md:mb-6">
                    <div className="p-2.5 md:p-3 bg-white border border-zinc-200 rounded-xl flex items-center gap-2">
                      <Plug className="w-4 h-4 md:w-5 md:h-5 text-amber-500 shrink-0" weight="fill" />
                      <div className="flex flex-col">
                        <span className="text-[9px] md:text-[10px] text-zinc-400 font-bold uppercase">Power</span>
                        <span className="text-xs font-bold text-zinc-800">{selectedSeat.hasPower ? '230V + Type-C' : 'None'}</span>
                      </div>
                    </div>

                    <div className="p-2.5 md:p-3 bg-white border border-zinc-200 rounded-xl flex items-center gap-2">
                      <Sun className="w-4 h-4 md:w-5 md:h-5 text-sky-500 shrink-0" weight="fill" />
                      <div className="flex flex-col">
                        <span className="text-[9px] md:text-[10px] text-zinc-400 font-bold uppercase">Daylight</span>
                        <span className="text-xs font-bold text-zinc-800">{selectedSeat.nearWindow ? 'Direct Window' : 'Diffused LED'}</span>
                      </div>
                    </div>

                    <div className="p-2.5 md:p-3 bg-white border border-zinc-200 rounded-xl flex items-center gap-2">
                      <Chair className="w-4 h-4 md:w-5 md:h-5 text-emerald-600 shrink-0" weight="fill" />
                      <div className="flex flex-col">
                        <span className="text-[9px] md:text-[10px] text-zinc-400 font-bold uppercase">Desk Type</span>
                        <span className="text-xs font-bold text-zinc-800">Honey Teak Wood</span>
                      </div>
                    </div>

                    <div className="p-2.5 md:p-3 bg-white border border-zinc-200 rounded-xl flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 md:w-5 md:h-5 text-indigo-500 shrink-0" weight="fill" />
                      <div className="flex flex-col">
                        <span className="text-[9px] md:text-[10px] text-zinc-400 font-bold uppercase">Noise Level</span>
                        <span className="text-xs font-bold text-zinc-800">&lt; 34 dB (Silent)</span>
                      </div>
                    </div>
                  </div>

                  {/* Booking Section if Available */}
                  {selectedSeat.status === 'Available' ? (
                    <div className="space-y-3.5">
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-zinc-600 block mb-2">
                          Select Study Duration
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { label: '1 Hour', min: 60 },
                            { label: '2 Hours', min: 120 },
                            { label: '3 Hours', min: 180 }
                          ].map(d => (
                            <button
                              key={d.min}
                              onClick={() => setSelectedDuration(d.min)}
                              className={clsx(
                                "py-2 rounded-xl text-xs font-bold transition-all",
                                selectedDuration === d.min
                                  ? "bg-[#780000] text-white shadow-xs"
                                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                              )}
                            >
                              {d.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button disabled={busy || !!mySession || store.connection !== "online"} onClick={()=>command('book-now','Checked in. Your study session has started.')} className="w-full rounded-xl bg-[#68182e] text-white py-3 font-bold">
                        Book now &amp; check in
                      </button>
                      <button disabled={busy || !!mySession || store.connection !== "online"} onClick={handleBooking} className="w-full rounded-xl border border-[#99586b] text-[#68182e] bg-white py-3 mt-2 font-semibold">
                        Hold for 5 minutes
                      </button>
                      <p role="status" className="mt-2 text-xs text-zinc-600">{busy ? 'Saving your booking…' : mySession ? 'Release your current seat first.' : 'Already at the seat? Book now starts your session. A hold expires unless you check in within 5 minutes.'}</p>
                    </div>
                  ) : (
                    <div className="p-3.5 bg-zinc-100 rounded-xl border border-zinc-200 text-center">
                      <span className="text-xs font-medium text-zinc-600">
                        This seat is currently <strong className="text-zinc-900">{selectedSeat.status.toLowerCase()}</strong>. Please choose another seat.
                      </span>
                    </div>
                  )}
                </div>
              ) : null}

              {/* Bottom Institutional Seal */}
              <div className="pt-4 md:pt-6 border-t border-zinc-100 text-center hidden md:block">
                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                  Thapar Smart Library Infrastructure
                </span>
              </div>
            </div>
          </aside>
        )}

      </div>

    </div>
  );
}









