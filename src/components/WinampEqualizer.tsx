import React, { useState } from 'react';
import { playClickSFX } from '../services/audioService';
import { Sliders, RotateCcw } from 'lucide-react';

export const WinampEqualizer: React.FC = () => {
  const [eqEnabled, setEqEnabled] = useState(true);
  const [autoEnabled, setAutoEnabled] = useState(false);
  const [preamp, setPreamp] = useState(50);
  const [bands, setBands] = useState<number[]>([60, 75, 80, 65, 50, 45, 60, 70, 85, 90]);
  const [activePreset, setActivePreset] = useState('Rock');

  const bandsLabels = ['60Hz', '170Hz', '310Hz', '600Hz', '1kHz', '3kHz', '6kHz', '12kHz', '14kHz', '16kHz'];

  const presets: Record<string, number[]> = {
    Flat: [50, 50, 50, 50, 50, 50, 50, 50, 50, 50],
    Rock: [75, 65, 40, 30, 45, 60, 75, 85, 85, 85],
    Pop: [35, 55, 75, 80, 60, 45, 35, 35, 50, 50],
    Techno: [85, 80, 50, 30, 50, 75, 85, 85, 80, 75],
    FullBass: [95, 90, 85, 60, 40, 25, 20, 20, 20, 20],
    Soft: [55, 45, 35, 30, 35, 50, 65, 75, 80, 85],
    Vocal: [25, 35, 50, 80, 85, 85, 75, 60, 40, 25],
  };

  const handleApplyPreset = (name: string) => {
    playClickSFX();
    setActivePreset(name);
    setBands(presets[name]);
  };

  const handleBandChange = (idx: number, val: number) => {
    const updated = [...bands];
    updated[idx] = val;
    setBands(updated);
  };

  return (
    <div className="bg-[#151821] p-3 text-slate-100 font-mono text-xs flex flex-col justify-between select-none min-h-[220px] w-[360px]">
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
        <div className="flex items-center gap-2 text-blue-400 font-bold text-xs">
          <Sliders className="w-4 h-4" />
          <span>WINAMP EQUALIZER (10-BAND)</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setEqEnabled(!eqEnabled)}
            className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
              eqEnabled
                ? 'bg-emerald-600 text-black border-emerald-400'
                : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
          >
            ON
          </button>
          <button
            onClick={() => setAutoEnabled(!autoEnabled)}
            className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
              autoEnabled
                ? 'bg-blue-600 text-white border-blue-400'
                : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
          >
            AUTO
          </button>
        </div>
      </div>

      {/* Preset Selector Buttons */}
      <div className="flex items-center gap-1 overflow-x-auto pb-2 mb-1 no-scrollbar">
        {Object.keys(presets).map((name) => (
          <button
            key={name}
            onClick={() => handleApplyPreset(name)}
            className={`px-2 py-0.5 rounded text-[10px] font-bold whitespace-nowrap border transition ${
              activePreset === name
                ? 'bg-blue-600 text-white border-blue-400'
                : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      {/* Band Sliders Container */}
      <div className="bg-black/60 p-2 rounded border border-slate-800 flex items-center justify-between gap-1 h-[130px]">
        {/* Preamp */}
        <div className="flex flex-col items-center justify-between h-full border-r border-slate-800 pr-2">
          <span className="text-[9px] text-yellow-400 font-bold">PRE</span>
          <input
            type="range"
            min="0"
            max="100"
            value={preamp}
            onChange={(e) => setPreamp(Number(e.target.value))}
            className="h-20 w-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-yellow-400 [writing-mode:vertical-lr] [direction:rtl]"
          />
          <span className="text-[9px] text-slate-500">{preamp}</span>
        </div>

        {/* 10 Band EQ Sliders */}
        <div className="flex-1 flex items-center justify-around h-full pl-1">
          {bands.map((val, idx) => (
            <div key={idx} className="flex flex-col items-center justify-between h-full">
              <span className="text-[8px] text-slate-500 font-mono">{bandsLabels[idx]}</span>
              <input
                type="range"
                min="0"
                max="100"
                value={val}
                onChange={(e) => handleBandChange(idx, Number(e.target.value))}
                className="h-20 w-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-emerald-400 [writing-mode:vertical-lr] [direction:rtl]"
              />
              <span className="text-[8px] text-emerald-400">{val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
