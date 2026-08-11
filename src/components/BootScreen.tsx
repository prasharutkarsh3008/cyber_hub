import React, { useState, useEffect } from 'react';
import { playStartSessionSFX } from '../services/audioService';
import { Terminal, Power, Monitor, HardDrive, Wifi, ShieldCheck } from 'lucide-react';

interface BootScreenProps {
  onBootComplete: () => void;
}

export const BootScreen: React.FC<BootScreenProps> = ({ onBootComplete }) => {
  const [bootLogs, setBootLogs] = useState<string[]>([]);
  const [isBooting, setIsBooting] = useState(false);
  const [memoryCount, setMemoryCount] = useState(0);

  const initialLogs = [
    'SUNRISE_OS v2.9 (C) 2004 Sunrise Cyber Cafe Systems',
    'Main Processor: Intel(R) Pentium(R) 4 CPU 2.40GHz',
    'Primary Master: WDC WD800BB-00JHC0 80.0GB IDE Hard Drive',
    'Primary Slave: SONY CD-RW CRX230ED ATAPI Drive',
    'Sound Card: Sound Blaster Live! 24-bit Surround',
    'Cyber Cafe Session Meter: System PC-04 Ready (Rate: ₹20/hr)',
  ];

  useEffect(() => {
    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < initialLogs.length) {
        setBootLogs((prev) => [...prev, initialLogs[currentIdx]]);
        currentIdx++;
      } else {
        clearInterval(interval);
      }
    }, 150);

    // Memory test animation
    let mem = 0;
    const memInterval = setInterval(() => {
      mem += 32;
      if (mem <= 524288) {
        setMemoryCount(mem);
      } else {
        clearInterval(memInterval);
      }
    }, 40);

    return () => {
      clearInterval(interval);
      clearInterval(memInterval);
    };
  }, []);

  const handleStartBoot = () => {
    setIsBooting(true);
    playStartSessionSFX();
    
    setTimeout(() => {
      onBootComplete();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-[100000] bg-black text-emerald-400 font-mono flex flex-col justify-between p-6 md:p-12 select-none overflow-hidden">
      {/* Top Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-emerald-800/80 pb-3">
          <div className="flex items-center gap-3 text-lg md:text-xl font-bold tracking-widest text-emerald-300">
            <Monitor className="w-6 h-6 animate-pulse text-emerald-400" />
            <span>SUNRISE CYBER CAFE — SYSTEM PC-04</span>
          </div>
          <div className="text-xs text-emerald-600 uppercase tracking-widest hidden sm:block">
            BIOS Version 4.06 PG (2004)
          </div>
        </div>

        {/* RAM Check */}
        <div className="flex items-center gap-4 text-sm md:text-base">
          <HardDrive className="w-5 h-5 text-emerald-500" />
          <span>Testing System RAM: <strong className="text-white">{(memoryCount / 1024).toFixed(0)} KB</strong> OK</span>
        </div>

        {/* Terminal Logs */}
        <div className="space-y-1 text-xs md:text-sm font-mono opacity-90 max-h-[45vh] overflow-y-auto pr-2">
          {bootLogs.map((log, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <span className="text-emerald-600">&gt;</span>
              <span>{log}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Middle Interactive Boot Call to Action */}
      <div className="my-auto flex flex-col items-center justify-center text-center space-y-6">
        <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 backdrop-blur shadow-[0_0_50px_rgba(34,255,102,0.15)] max-w-md w-full space-y-5">
          <div className="flex items-center justify-center gap-2 text-emerald-300 font-bold text-lg">
            <ShieldCheck className="w-5 h-5" />
            <span>AUDIO & MEDIA SYSTEM LOCKED</span>
          </div>
          <p className="text-xs text-emerald-400/80 leading-relaxed">
            Click below to initialize <strong>Sound Blaster Audio Context</strong>, unlock Winamp 2.9 player, and boot the 2000s Cyber Cafe Desktop interface.
          </p>

          <button
            onClick={handleStartBoot}
            disabled={isBooting}
            className={`w-full py-4 px-6 bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xl rounded tracking-widest transition-all transform active:scale-95 shadow-[0_0_20px_rgba(34,255,102,0.5)] flex items-center justify-center gap-3 ${
              isBooting ? 'opacity-70 animate-pulse' : 'hover:scale-[1.02]'
            }`}
          >
            <Power className="w-6 h-6 stroke-[3]" />
            <span>{isBooting ? 'BOOTING SYSTEM...' : 'START SESSION'}</span>
          </button>

          <div className="flex justify-between items-center text-[11px] text-emerald-500 border-t border-emerald-900/80 pt-3">
            <span>Rate: ₹20 / Hour</span>
            <span className="flex items-center gap-1"><Wifi className="w-3.5 h-3.5 text-emerald-400" /> 128 Kbps LAN</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-emerald-700 border-t border-emerald-900/60 pt-3">
        <span>Press DEL to Enter Setup | F8 for Boot Menu</span>
        <span>Sunrise OS System PC-04</span>
      </div>
    </div>
  );
};
