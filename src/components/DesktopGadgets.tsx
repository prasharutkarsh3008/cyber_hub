import React, { useState, useEffect } from 'react';
import { Clock, Cpu, Coffee, X, ChevronRight } from 'lucide-react';
import { WindowId } from '../types';
import { playClickSFX } from '../services/audioService';

interface DesktopGadgetsProps {
  onOpenWindow: (id: WindowId) => void;
  onCloseGadgets: () => void;
}

export const DesktopGadgets: React.FC<DesktopGadgetsProps> = ({
  onOpenWindow,
  onCloseGadgets,
}) => {
  const [time, setTime] = useState(new Date());
  const [cpuUsage, setCpuUsage] = useState(24);
  const [ramUsage, setRamUsage] = useState(58);

  // Live Clock & Gauge simulation ticker
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
      // Smooth dynamic fluctuation for CPU and RAM gauges
      setCpuUsage((prev) => {
        const delta = Math.floor(Math.random() * 9) - 4;
        return Math.max(12, Math.min(85, prev + delta));
      });
      setRamUsage((prev) => {
        const delta = Math.floor(Math.random() * 3) - 1;
        return Math.max(48, Math.min(72, prev + delta));
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Clock Hand Angles
  const secondsRatio = time.getSeconds() / 60;
  const minutesRatio = (secondsRatio + time.getMinutes()) / 60;
  const hoursRatio = (minutesRatio + (time.getHours() % 12)) / 12;

  const secondsAngle = secondsRatio * 360;
  const minutesAngle = minutesRatio * 360;
  const hoursAngle = hoursRatio * 360;

  return (
    <div className="hidden lg:flex flex-col gap-4 fixed right-4 top-10 z-20 select-none animate-fadeIn">
      {/* Gadgets Sidebar Header Control */}
      <div className="flex items-center justify-between text-[10px] text-white/70 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
        <span className="font-bold flex items-center gap-1 text-sky-300">
          <span>🪟</span> Win7 Gadgets
        </span>
        <button
          onClick={() => {
            playClickSFX();
            onCloseGadgets();
          }}
          className="hover:text-red-400 transition"
          title="Close Desktop Gadgets"
        >
          <X className="w-3 h-3" />
        </button>
      </div>

      {/* GADGET 1: WINDOWS 7 ANALOG CLOCK */}
      <div className="w-40 h-40 rounded-full bg-gradient-to-b from-slate-200/90 via-slate-400/80 to-slate-700/90 border-4 border-slate-300/60 shadow-[0_8px_32px_rgba(0,0,0,0.6)] backdrop-blur-lg relative flex items-center justify-center p-2 group hover:scale-105 transition-transform">
        <div className="w-full h-full rounded-full bg-slate-900/90 border border-black/80 relative flex items-center justify-center shadow-inner">
          {/* Hour ticks */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => (
            <div
              key={i}
              className="absolute w-0.5 h-1.5 bg-slate-400/80 top-1"
              style={{
                transform: `rotate(${deg}deg)`,
                transformOrigin: '0 62px',
              }}
            />
          ))}

          {/* Clock Brand Label */}
          <div className="absolute top-8 text-[9px] font-bold text-sky-400/80 tracking-widest uppercase">
            AERO 2009
          </div>

          {/* Hour Hand */}
          <div
            className="absolute bottom-1/2 left-1/2 w-1 h-9 bg-slate-100 rounded-full origin-bottom shadow-md"
            style={{ transform: `translateX(-50%) rotate(${hoursAngle}deg)` }}
          />

          {/* Minute Hand */}
          <div
            className="absolute bottom-1/2 left-1/2 w-0.5 h-12 bg-sky-300 rounded-full origin-bottom shadow-md"
            style={{ transform: `translateX(-50%) rotate(${minutesAngle}deg)` }}
          />

          {/* Second Hand */}
          <div
            className="absolute bottom-1/2 left-1/2 w-[1px] h-14 bg-red-500 origin-bottom"
            style={{ transform: `translateX(-50%) rotate(${secondsAngle}deg)` }}
          />

          {/* Center Pin */}
          <div className="w-2.5 h-2.5 rounded-full bg-red-600 border border-white z-10 shadow" />

          {/* Digital Time Popup on Hover */}
          <div className="absolute bottom-3 text-[10px] font-mono text-slate-300 font-bold bg-black/60 px-1.5 py-0.5 rounded border border-white/10">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </div>
        </div>
      </div>

      {/* GADGET 2: CPU / RAM PERFORMANCE METER */}
      <div className="w-40 bg-slate-900/85 border border-white/20 rounded-2xl p-3 shadow-[0_8px_32px_rgba(0,0,0,0.6)] backdrop-blur-xl text-white space-y-3 hover:scale-105 transition-transform">
        <div className="flex items-center justify-between text-[11px] font-bold border-b border-white/10 pb-1.5">
          <span className="flex items-center gap-1 text-sky-300">
            <Cpu className="w-3.5 h-3.5" /> Performance
          </span>
          <span className="text-[9px] text-slate-400">PC-04</span>
        </div>

        {/* CPU Gauge Dial */}
        <div className="space-y-1">
          <div className="flex justify-between text-[10px] text-slate-300">
            <span>CPU Usage</span>
            <span className="font-mono text-sky-400 font-bold">{cpuUsage}%</span>
          </div>
          <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden p-0.5 border border-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500 transition-all duration-500"
              style={{ width: `${cpuUsage}%` }}
            />
          </div>
        </div>

        {/* RAM Gauge Dial */}
        <div className="space-y-1">
          <div className="flex justify-between text-[10px] text-slate-300">
            <span>RAM Memory</span>
            <span className="font-mono text-emerald-400 font-bold">{ramUsage}%</span>
          </div>
          <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden p-0.5 border border-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-green-500 transition-all duration-500"
              style={{ width: `${ramUsage}%` }}
            />
          </div>
        </div>
      </div>

      {/* GADGET 3: CYBER CAFE QUICK ORDER WIDGET */}
      <div className="w-40 bg-gradient-to-b from-slate-900/90 to-blue-950/90 border border-sky-400/30 rounded-2xl p-3 shadow-[0_8px_32px_rgba(0,0,0,0.6)] backdrop-blur-xl text-white space-y-2 hover:scale-105 transition-transform">
        <div className="flex items-center justify-between text-[11px] font-bold text-amber-300 border-b border-white/10 pb-1">
          <span className="flex items-center gap-1">
            <Coffee className="w-3.5 h-3.5 text-amber-400" /> Cafe Canteen
          </span>
          <span className="text-[9px] bg-emerald-600/80 px-1.5 py-0.2 rounded text-white font-mono">
            Active
          </span>
        </div>

        <p className="text-[10px] text-slate-300 leading-tight">
          Session Paid: <strong className="text-white">02h 00m</strong>
        </p>

        <button
          onClick={() => {
            playClickSFX();
            onOpenWindow('cafe_admin');
          }}
          className="w-full py-1.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 rounded-lg text-[10px] font-black flex items-center justify-center gap-1 shadow transition active:scale-95"
        >
          <span>Order Snacks & Bill</span>
          <ChevronRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
