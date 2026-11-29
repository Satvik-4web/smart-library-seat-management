import React, { useRef, useState, useMemo } from 'react';
import clsx from 'clsx';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { useVirtualizer } from '@tanstack/react-virtual';
import { MagnifyingGlass, Plug, Sun, CheckCircle, Clock, ShieldCheck, Wrench, Funnel } from '@phosphor-icons/react';
import Library3D from './Library3D/Library3D';

export default function InteractiveSeatMap({ book, entrance, consumeEntrance, floor, 
  seats = [], 
  selectedSeatId, 
  onSelectSeat,
  bookingBlocked,
  onBookSeat,
  onReserveSeat, 
  viewMode = '3d',
  cameraPreset = 'iso',
  presetNonce = 0
}) {
  const parentRef = useRef(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Filtered seats for list view
  const filteredSeats = useMemo(() => {
    return seats.filter(s => {
      const matchesSearch = s.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            s.zone.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'ALL' || s.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [seats, searchQuery, statusFilter]);

  const virtualizer = useVirtualizer({
    count: filteredSeats.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 84,
    overscan: 6,
  });

  // ==========================================
  // 1. LIST VIEW (Formally Clean Architectural Directory)
  // ==========================================
  if (viewMode === 'list') {
    return (
      <div className="w-full h-full bg-[#FAF7F2] flex flex-col overflow-hidden">
        {/* Search & Filter Toolbar */}
        <div className="bg-white/80 backdrop-blur-md border-b border-zinc-200/80 px-6 pt-24 pb-4 flex flex-wrap items-center justify-start gap-4 md:pr-80">
          <div className="flex items-center gap-2 bg-zinc-100 px-3.5 py-2 rounded-xl border border-zinc-200 w-full sm:w-72">
            <MagnifyingGlass className="w-4 h-4 text-zinc-400 shrink-0" />
            <input 
              type="text"
              placeholder="Search seat number or zone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-xs font-medium text-zinc-800 placeholder-zinc-400 outline-none w-full"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {['ALL', 'Available', 'Occupied', 'Away', 'Reserved'].map((filter) => (
              <button
                key={filter}
                onClick={() => setStatusFilter(filter)}
                className={clsx(
                  "px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap",
                  statusFilter === filter
                    ? "bg-[#780000] text-white shadow-sm"
                    : "bg-white text-zinc-600 border border-zinc-200 hover:bg-zinc-50"
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Virtualized Seat Table */}
        <div ref={parentRef} className="flex-1 overflow-y-auto px-6 py-4">
          <div
            className="max-w-5xl"
            style={{
              height: `${virtualizer.getTotalSize()}px`,
              width: '100%',
              position: 'relative',
            }}
          >
            {virtualizer.getVirtualItems().map((virtualItem) => {
              const seat = filteredSeats[virtualItem.index];
              const isSelected = selectedSeatId === seat.id;
              
              return (
                <div
                  key={virtualItem.key}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: `${virtualItem.size}px`,
                    transform: `translateY(${virtualItem.start}px)`,
                    paddingBottom: '10px'
                  }}
                >
                  <div
                    onClick={() => onSelectSeat(seat.id)}
                    className={clsx(
                      "h-full px-5 py-3 rounded-xl border-2 transition-all flex items-center justify-between cursor-pointer",
                      isSelected
                        ? "border-[#780000] bg-red-50/70 shadow-sm"
                        : "border-zinc-200/90 bg-white hover:border-zinc-300 hover:shadow-xs"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div className={clsx(
                        "w-10 h-10 rounded-lg flex items-center justify-center font-black text-sm",
                        isSelected ? "bg-[#780000] text-white" : "bg-zinc-100 text-zinc-800"
                      )}>
                        {seat.id.includes('-') ? seat.id.split('-')[1] : seat.id}
                      </div>

                      <div className="flex flex-col">
                        <span className="font-bold text-sm text-zinc-900">{seat.id}</span>
                        <div className="flex items-center gap-3 text-xs text-zinc-500 font-medium">
                          <span>{seat.zone === 'z-left' ? 'West Wing (Silent Study)' : 'East Wing (Digital Commons)'}</span>
                          <span className="text-zinc-300">•</span>
                          <div className="flex items-center gap-2">
                            {seat.hasPower && (
                              <span className="flex items-center gap-0.5 text-amber-600 font-medium">
                                <Plug className="w-3.5 h-3.5" weight="fill" /> 230V AC
                              </span>
                            )}
                            {seat.nearWindow && (
                              <span className="flex items-center gap-0.5 text-sky-600 font-medium">
                                <Sun className="w-3.5 h-3.5" weight="fill" /> Window
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className={clsx(
                        "text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full flex items-center gap-1.5",
                        seat.status === 'Available' ? "bg-emerald-100 text-emerald-800" :
                        seat.status === 'Occupied' ? "bg-red-100 text-red-800" :
                        seat.status === 'Away' ? "bg-amber-100 text-amber-800" :
                        seat.status === 'Reserved' ? "bg-blue-100 text-blue-800" : "bg-zinc-100 text-zinc-800"
                      )}>
                        <span className={clsx(
                          "w-2 h-2 rounded-full",
                          seat.status === 'Available' ? "bg-emerald-500 animate-pulse" :
                          seat.status === 'Occupied' ? "bg-red-500" :
                          seat.status === 'Away' ? "bg-amber-500" : "bg-zinc-400"
                        )} />
                        {seat.status}
                      </span>

                      {seat.status === 'Available' && (
                        <div className="flex flex-wrap items-center gap-2" title={bookingBlocked || undefined}>
                          <button type="button" disabled={Boolean(bookingBlocked)}
                            onClick={event => { event.stopPropagation(); onBookSeat(seat.id); }}
                            className="rounded-lg bg-[#780000] text-white px-3 py-1.5 text-xs font-bold disabled:opacity-50">Book Now</button>
                          <button type="button" disabled={Boolean(bookingBlocked)}
                            onClick={event => { event.stopPropagation(); onReserveSeat(seat.id); }}
                            className="rounded-lg border border-[#780000] px-3 py-1.5 text-xs font-bold text-[#780000] disabled:opacity-50">Reserve for 5 min</button>
                          {bookingBlocked && <small>{bookingBlocked}</small>}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // 2. 2D ARCHITECTURAL BLUEPRINT VIEW
  // ==========================================
  if (viewMode === '2d') {
    return (
      <div className="w-full h-full bg-[#F5F2EB] relative overflow-hidden flex items-center justify-center">
        <TransformWrapper
          initialScale={1}
          minScale={0.5}
          maxScale={3}
          centerOnInit
          wheel={{ step: 0.1 }}
        >
          <TransformComponent wrapperStyle={{ width: '100%', height: '100%' }}>
            <div className="w-[1020px] h-[680px] bg-white border-2 border-zinc-300 rounded-2xl shadow-xl relative mx-auto my-auto overflow-hidden">
              
              {/* Architectural Grid Background */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:24px_24px] opacity-60" />
              
              {/* North Windows Band */}
              <div className="absolute top-0 left-0 w-full h-8 bg-sky-50 border-b border-sky-200 flex items-center justify-center">
                <span className="text-[10px] font-black text-sky-800 tracking-widest uppercase">
                  North Panoramic Campus Window Wall • Natural Daylight Zone
                </span>
              </div>

              {/* Central Terrazzo Walkway */}
              <div className="absolute top-8 bottom-12 left-[480px] w-[60px] bg-amber-50/50 border-x border-amber-200/60 flex items-center justify-center">
                <span className="text-[9px] font-bold text-amber-800/60 uppercase tracking-widest -rotate-90">
                  Main Circulation Aisle
                </span>
              </div>

              {/* West Wing Study Area */}
              <div className="absolute top-12 left-12 text-zinc-400 font-black text-xs tracking-wider uppercase">
                West Wing • Silent Study Hall
              </div>

              {/* East Wing Digital Area */}
              <div className="absolute top-12 right-12 text-zinc-400 font-black text-xs tracking-wider uppercase text-right">
                East Wing • Digital Commons & Stacks
              </div>

              {/* South Entrance Barrier */}
              <div className="absolute bottom-0 left-0 w-full h-10 bg-zinc-100 border-t border-zinc-200 flex items-center justify-between px-8">
                <span className="text-[10px] font-black text-zinc-600 tracking-wider uppercase">
                  Circulation & Help Desk
                </span>
                <span className="text-[10px] font-black text-emerald-700 tracking-wider uppercase">
                  RFID Security Speed Gates
                </span>
                <span className="text-[10px] font-black text-zinc-600 tracking-wider uppercase">
                  Interactive Floor Kiosk
                </span>
              </div>

              {/* Window Study Counter Outline */}
              <div 
                className="absolute bg-sky-50/80 border-2 border-sky-300 rounded-lg flex items-center justify-center pointer-events-none"
                style={{ left: '40px', top: '35px', width: '940px', height: '30px' }}
              >
                <span className="text-[8px] font-black uppercase text-sky-800/50 tracking-wider">
                  Panoramic Window Study Counter • Natural Daylight
                </span>
              </div>

              {/* Communal Tables 2D Outlines */}
              {[
                { label: "West Silent Bench A", left: 165, top: 160, width: 280, height: 65 },
                { label: "West Silent Bench B", left: 165, top: 305, width: 280, height: 65 },
                { label: "East Commons Bench A", left: 575, top: 160, width: 280, height: 65 },
                { label: "East Commons Bench B", left: 575, top: 305, width: 280, height: 65 },
              ].map((t, idx) => (
                <div
                  key={`table-${idx}`}
                  className="absolute bg-amber-50/70 border-2 border-amber-300 rounded-lg flex items-center justify-center pointer-events-none"
                  style={{
                    left: `${t.left}px`,
                    top: `${t.top}px`,
                    width: `${t.width}px`,
                    height: `${t.height}px`
                  }}
                >
                  <span className="text-[9px] font-black uppercase text-amber-800/40 tracking-wider">
                    {t.label}
                  </span>
                </div>
              ))}

              {/* Grand Staircase Blueprint Outline */}
              <div 
                className="absolute bg-zinc-100 border-2 border-zinc-400 rounded-lg flex flex-col items-center justify-center pointer-events-none"
                style={{ left: '445px', top: '500px', width: '130px', height: '110px' }}
              >
                <span className="text-[8px] font-black uppercase text-zinc-600 tracking-wider">
                  Grand Staircase
                </span>
                <span className="text-[7px] font-bold text-zinc-400">
                  ▲ Up to Mezzanine
                </span>
              </div>

              {/* Curved Pod Outline */}
              <div 
                className="absolute rounded-full border-2 border-dashed border-amber-500 bg-amber-50/60 flex items-center justify-center pointer-events-none"
                style={{ left: '810px', top: '440px', width: '120px', height: '120px' }}
              >
                <span className="text-[8px] font-black uppercase text-amber-900/60 text-center leading-tight">
                  Collab<br/>Pod
                </span>
              </div>

              {/* Seats rendered on blueprint */}
              {seats.map(seat => {
                const isSelected = selectedSeatId === seat.id;
                return (
                  <div
                    key={seat.id}
                    onClick={() => onSelectSeat(seat.id)}
                    className={clsx(
                      "absolute w-12 h-10 rounded-lg flex flex-col items-center justify-center cursor-pointer shadow-sm transition-all duration-150 transform hover:scale-110",
                      isSelected ? "ring-3 ring-[#780000] scale-110 z-20 shadow-md" : "z-10",
                      seat.status === 'Available' ? "bg-emerald-500 text-white" :
                      seat.status === 'Occupied' ? "bg-red-500 text-white" :
                      seat.status === 'Away' ? "bg-amber-500 text-white" :
                      seat.status === 'Reserved' ? "bg-blue-500 text-white" : "bg-zinc-400 text-white"
                    )}
                    style={{
                      left: `${((seat.x + 14) / 28) * 980 + 20}px`,
                      top: `${((seat.z + 9) / 18) * 580 + 40}px`,
                      transform: 'translate(-50%, -50%)'
                    }}
                    title={`${seat.id} - ${seat.status}`}
                  >
                    <span className="text-[10px] font-black leading-none">
                      {seat.id.includes('-') ? seat.id.split('-')[1] : seat.id}
                    </span>
                    <div className="flex items-center gap-1 mt-0.5">
                      {seat.hasPower && <div className="w-1.5 h-1.5 rounded-full bg-amber-200" title="Power" />}
                      {seat.nearWindow && <div className="w-1.5 h-1.5 rounded-full bg-sky-200" title="Window" />}
                    </div>
                  </div>
                );
              })}
            </div>
          </TransformComponent>
        </TransformWrapper>
      </div>
    );
  }

  // ==========================================
  // 3. 3D DIGITAL TWIN VIEW
  // ==========================================
  return (
    <Library3D book={book} entrance={entrance} consumeEntrance={consumeEntrance} floor={floor} 
      seats={seats}
      selectedSeatId={selectedSeatId}
      onSelectSeat={onSelectSeat}
      cameraPreset={cameraPreset}
      presetNonce={presetNonce}
    />
  );
}


