import React, { useState, useEffect } from 'react';
import { WindowId, WindowState, SystemTheme, OSVersion } from '../types';
import { THEME_PRESETS } from './SettingsApp';
import { playClickSFX } from '../services/audioService';
import {
  Monitor,
  Power,
  Volume2,
  VolumeX,
  Tv,
  Sparkles,
  Search,
  Folder,
  Image as ImageIcon,
  Music,
  HardDrive,
  Settings,
  ShieldAlert,
  ArrowRight,
  RefreshCcw,
} from 'lucide-react';

interface TaskbarProps {
  windows: WindowState[];
  activeWindowId: WindowId | null;
  onOpenWindow: (id: WindowId) => void;
  onToggleMinimize: (id: WindowId) => void;
  crtEnabled: boolean;
  onToggleCRT: () => void;
  onRestartSystem: () => void;
  currentThemeId?: string;
  showTicker?: boolean;
  soundEnabled?: boolean;
  onToggleSound?: () => void;
  osVersion?: OSVersion;
  onChangeOSVersion?: (os: OSVersion) => void;
  onMinimizeAll?: () => void;
}

export const Taskbar: React.FC<TaskbarProps> = ({
  windows,
  activeWindowId,
  onOpenWindow,
  onToggleMinimize,
  crtEnabled,
  onToggleCRT,
  onRestartSystem,
  currentThemeId = 'bliss',
  showTicker = true,
  soundEnabled = true,
  onToggleSound,
  osVersion = 'xp',
  onChangeOSVersion,
  onMinimizeAll,
}) => {
  const [isStartOpen, setIsStartOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [currentDate, setCurrentDate] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [quoteIdx, setQuoteIdx] = useState(0);

  const isWin7 = osVersion === 'win7';

  const activeTheme: SystemTheme =
    THEME_PRESETS.find((p) => p.id === currentThemeId) || THEME_PRESETS[0];

  const quotes = [
    'Welcome to Sunrise Cyber Cafe | PC-04 Connected @ 128 Kbps',
    'CS 1.6 LAN Match starting at 5:00 PM!',
    'Now Playing Winamp 2.9 Glassmorphism Music Player',
    'Order Hot Masala Chai & Samosa from My Computer Desk!',
    'Remember to check your Orkut Scraps and MSN Messenger!',
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );
      setCurrentDate(
        now.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })
      );
    }, 1000);

    const quoteTimer = setInterval(() => {
      setQuoteIdx((i) => (i + 1) % quotes.length);
    }, 6000);

    return () => {
      clearInterval(timer);
      clearInterval(quoteTimer);
    };
  }, []);

  const openWindows = windows.filter((w) => w.isOpen);

  const startMenuItems = [
    { id: 'winamp' as WindowId, title: 'Winamp 2.9 Media Player', icon: '💿' },
    { id: 'playlist' as WindowId, title: 'Playlist Manager', icon: '📜' },
    { id: 'ie' as WindowId, title: 'Internet Explorer 6 (Orkut & MSN)', icon: '🌐' },
    { id: 'msn' as WindowId, title: 'MSN Messenger 2004', icon: '💬' },
    { id: 'cafe_admin' as WindowId, title: 'Cafe Canteen & Bill', icon: '☕' },
    { id: 'minesweeper' as WindowId, title: 'Minesweeper Game', icon: '💣' },
    { id: 'paint' as WindowId, title: 'Paint XP', icon: '🎨' },
    { id: 'notepad' as WindowId, title: 'Notepad', icon: '📝' },
    { id: 'cs16' as WindowId, title: 'Counter-Strike 1.6', icon: '🎯' },
    { id: 'linkedin' as WindowId, title: 'Prashar Utkarsh - LinkedIn Profile', icon: '💼' },
    { id: 'settings' as WindowId, title: 'Control Panel Settings', icon: '⚙️' },
  ];

  const filteredMenuItems = startMenuItems.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-[99990] flex items-center justify-between px-1 shadow-2xl select-none font-sans text-xs transition-all duration-300 ${
        isWin7
          ? 'h-11 sm:h-12 bg-slate-900/70 backdrop-blur-2xl border-t border-white/30 shadow-[0_-5px_25px_rgba(0,0,0,0.6)]'
          : `h-10 ${activeTheme.taskbarBg} border-t border-white/20`
      }`}
    >
      {/* Start Button Area */}
      <div className="relative flex items-center">
        {isWin7 ? (
          /* Windows 7 Aero Start Orb */
          <button
            onClick={() => {
              playClickSFX();
              setIsStartOpen(!isStartOpen);
            }}
            className={`relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-sky-300 via-blue-600 to-indigo-950 border-2 border-sky-300/80 shadow-[0_0_14px_rgba(56,189,248,0.8),inset_0_2px_4px_rgba(255,255,255,0.9)] flex items-center justify-center hover:scale-105 active:scale-95 transition-all cursor-pointer group ${
              isStartOpen ? 'ring-2 ring-sky-300 brightness-110' : ''
            }`}
            title="Start"
          >
            {/* Windows 4-color Orb Icon */}
            <div className="grid grid-cols-2 gap-0.5 w-4 h-4 transform group-hover:rotate-6 transition-transform">
              <div className="bg-red-500 rounded-tl-[3px] shadow-[0_0_4px_#ef4444]" />
              <div className="bg-emerald-400 rounded-tr-[3px] shadow-[0_0_4px_#34d399]" />
              <div className="bg-blue-500 rounded-bl-[3px] shadow-[0_0_4px_#3b82f6]" />
              <div className="bg-amber-400 rounded-br-[3px] shadow-[0_0_4px_#fbbf24]" />
            </div>
            <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/40 via-transparent to-transparent pointer-events-none" />
          </button>
        ) : (
          /* Windows XP Start Button */
          <button
            onClick={() => {
              playClickSFX();
              setIsStartOpen(!isStartOpen);
            }}
            className={`h-8 flex items-center ${activeTheme.startButtonBg} px-4 rounded-r-xl shadow-[inset_1px_1px_2px_rgba(255,255,255,0.6)] cursor-pointer group active:opacity-90 transition ${
              isStartOpen ? 'brightness-90' : ''
            }`}
          >
            <span className="text-white font-bold italic text-sm drop-shadow-[1px_1px_1px_rgba(0,0,0,0.5)]">
              start
            </span>
          </button>
        )}

        {/* Start Menu Popup */}
        {isStartOpen && (
          <div
            className={`absolute bottom-12 left-0 z-[100000] shadow-2xl p-2 text-slate-100 flex flex-col gap-2 transition-all ${
              isWin7
                ? 'w-80 sm:w-[420px] bg-slate-900/95 backdrop-blur-2xl border border-white/30 rounded-t-2xl shadow-[0_0_35px_rgba(0,0,0,0.8)]'
                : 'w-64 max-w-[calc(100vw-16px)] bg-slate-900/95 backdrop-blur-xl border border-white/20 rounded-t-xl'
            }`}
          >
            {isWin7 ? (
              /* Windows 7 2-Column Real World Aero Start Menu */
              <div className="flex flex-col gap-2">
                {/* Header User Banner */}
                <div className="bg-gradient-to-r from-sky-900/80 via-blue-900/80 to-slate-900 p-2.5 rounded-xl border border-white/20 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 border-2 border-white/80 p-0.5 shadow-md flex items-center justify-center text-lg">
                      💻
                    </div>
                    <div>
                      <div className="font-bold text-sm text-white drop-shadow">Rahul (PC-04)</div>
                      <div className="text-[10px] text-sky-200">Sunrise Cyber Cafe Master</div>
                    </div>
                  </div>

                  {/* OS Switcher Direct Action Button */}
                  <button
                    onClick={() => {
                      playClickSFX();
                      if (onChangeOSVersion) onChangeOSVersion('xp');
                      setIsStartOpen(false);
                    }}
                    className="px-2.5 py-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-400/40 rounded-lg text-[10px] font-bold flex items-center gap-1 transition shadow"
                    title="Switch back to Windows XP Luna"
                  >
                    <RefreshCcw className="w-3 h-3" />
                    <span>To Win XP</span>
                  </button>
                </div>

                {/* 2 Column Body */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {/* Left Column: Programs List & Search */}
                  <div className="bg-slate-950/60 border border-white/10 rounded-xl p-2 flex flex-col justify-between h-[320px]">
                    <div className="space-y-1 overflow-y-auto pr-1">
                      {filteredMenuItems.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => {
                            playClickSFX();
                            onOpenWindow(item.id);
                            setIsStartOpen(false);
                          }}
                          className="w-full text-left px-2.5 py-1.5 hover:bg-sky-600/80 active:bg-sky-700 rounded-lg flex items-center gap-2 transition text-xs font-medium text-slate-100"
                        >
                          <span className="text-sm">{item.icon}</span>
                          <span className="truncate">{item.title}</span>
                        </button>
                      ))}
                    </div>

                    {/* Search Bar */}
                    <div className="mt-2 pt-2 border-t border-white/10 relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-4" />
                      <input
                        type="text"
                        placeholder="Search programs and files"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-8 pr-2 py-1.5 bg-black/60 border border-white/20 rounded-lg text-xs text-white placeholder-slate-400 focus:outline-none focus:border-sky-400"
                      />
                    </div>
                  </div>

                  {/* Right Column: Windows 7 System Folders & Actions */}
                  <div className="bg-slate-900/80 border border-white/10 rounded-xl p-2 flex flex-col justify-between h-[320px] text-xs">
                    <div className="space-y-1">
                      <button
                        onClick={() => {
                          onOpenWindow('mycomputer');
                          setIsStartOpen(false);
                        }}
                        className="w-full text-left px-2.5 py-1.5 hover:bg-white/10 rounded-lg flex items-center gap-2 text-slate-200"
                      >
                        <Folder className="w-4 h-4 text-amber-400" />
                        <span>Documents</span>
                      </button>

                      <button
                        onClick={() => {
                          onOpenWindow('mycomputer');
                          setIsStartOpen(false);
                        }}
                        className="w-full text-left px-2.5 py-1.5 hover:bg-white/10 rounded-lg flex items-center gap-2 text-slate-200"
                      >
                        <ImageIcon className="w-4 h-4 text-emerald-400" />
                        <span>Pictures</span>
                      </button>

                      <button
                        onClick={() => {
                          onOpenWindow('winamp');
                          setIsStartOpen(false);
                        }}
                        className="w-full text-left px-2.5 py-1.5 hover:bg-white/10 rounded-lg flex items-center gap-2 text-slate-200"
                      >
                        <Music className="w-4 h-4 text-cyan-400" />
                        <span>Music</span>
                      </button>

                      <button
                        onClick={() => {
                          onOpenWindow('mycomputer');
                          setIsStartOpen(false);
                        }}
                        className="w-full text-left px-2.5 py-1.5 hover:bg-white/10 rounded-lg flex items-center gap-2 text-slate-200"
                      >
                        <HardDrive className="w-4 h-4 text-blue-400" />
                        <span>Computer</span>
                      </button>

                      <div className="border-t border-white/10 my-1" />

                      <button
                        onClick={() => {
                          onOpenWindow('settings');
                          setIsStartOpen(false);
                        }}
                        className="w-full text-left px-2.5 py-1.5 hover:bg-white/10 rounded-lg flex items-center gap-2 text-slate-200"
                      >
                        <Settings className="w-4 h-4 text-slate-400" />
                        <span>Control Panel</span>
                      </button>

                      <button
                        onClick={() => {
                          onOpenWindow('cafe_admin');
                          setIsStartOpen(false);
                        }}
                        className="w-full text-left px-2.5 py-1.5 hover:bg-white/10 rounded-lg flex items-center gap-2 text-slate-200"
                      >
                        <ShieldAlert className="w-4 h-4 text-purple-400" />
                        <span>Cafe Admin Canteen</span>
                      </button>
                    </div>

                    {/* Bottom Shut Down Split Button */}
                    <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                      <button
                        onClick={() => {
                          onRestartSystem();
                          setIsStartOpen(false);
                        }}
                        className="flex-1 py-1.5 bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white rounded-lg font-bold flex items-center justify-center gap-2 shadow"
                      >
                        <Power className="w-3.5 h-3.5" />
                        <span>Shut down</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Windows XP Classic Start Menu */
              <>
                <div className="bg-gradient-to-r from-blue-700 to-indigo-800 p-3 rounded-lg text-white flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Monitor className="w-6 h-6 text-[#22FF66]" />
                    <div>
                      <div className="font-bold text-sm">Rahul (PC-04)</div>
                      <div className="text-[10px] text-blue-200">Sunrise Cyber Cafe System</div>
                    </div>
                  </div>

                  {/* OS Switcher Button */}
                  <button
                    onClick={() => {
                      playClickSFX();
                      if (onChangeOSVersion) onChangeOSVersion('win7');
                      setIsStartOpen(false);
                    }}
                    className="px-2 py-1 bg-sky-500/30 hover:bg-sky-500/50 text-sky-200 border border-sky-300/40 rounded text-[10px] font-bold flex items-center gap-1 transition"
                    title="Upgrade framework to Windows 7 Aero Glass"
                  >
                    <ArrowRight className="w-3 h-3 text-sky-400" />
                    <span>Win 7 Aero</span>
                  </button>
                </div>

                <div className="space-y-1 divide-y divide-slate-800">
                  {startMenuItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        playClickSFX();
                        onOpenWindow(item.id);
                        setIsStartOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 hover:bg-blue-600 active:bg-blue-700 rounded flex items-center gap-2 transition touch-manipulation"
                    >
                      <span>{item.icon}</span>
                      <span>{item.title}</span>
                    </button>
                  ))}

                  <button
                    onClick={() => {
                      onRestartSystem();
                      setIsStartOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-red-600 active:bg-red-700 rounded text-red-300 hover:text-white flex items-center gap-2 font-bold transition touch-manipulation pt-2"
                  >
                    <Power className="w-4 h-4" />
                    <span>Restart Session</span>
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Ticker Bar */}
      {showTicker && (
        <div className="hidden md:flex ml-4 px-3 py-1 bg-black/20 rounded-md border border-white/5 items-center gap-2 text-white text-[11px] font-medium max-w-sm truncate">
          <Sparkles className="w-3.5 h-3.5 text-[#22FF66] shrink-0 animate-pulse" />
          <span className="truncate">{quotes[quoteIdx]}</span>
        </div>
      )}

      {/* Taskbar Open Window Buttons */}
      <div className="flex-1 flex items-center gap-1.5 mx-2 sm:mx-3 overflow-x-auto">
        {openWindows.map((w) => {
          const isActive = activeWindowId === w.id && !w.isMinimized;
          return (
            <button
              key={w.id}
              onClick={() => {
                playClickSFX();
                onToggleMinimize(w.id);
              }}
              className={`h-7 px-2 sm:px-3 rounded-lg flex items-center gap-1.5 border max-w-[120px] sm:max-w-[160px] truncate transition touch-manipulation ${
                isWin7
                  ? isActive
                    ? 'bg-sky-500/40 text-white border-sky-300 shadow-[inset_0_1px_2px_rgba(255,255,255,0.6)] font-bold border-b-2 border-b-sky-400'
                    : 'bg-white/10 hover:bg-white/20 text-slate-200 border-white/20'
                  : isActive
                  ? 'bg-blue-800 text-white border-blue-300 font-bold shadow-inner'
                  : 'bg-blue-600/50 hover:bg-blue-500 text-blue-100 border-blue-400/30'
              }`}
            >
              <span className="text-xs">{w.icon}</span>
              <span className="truncate text-[10px] sm:text-[11px]">{w.title}</span>
            </button>
          );
        })}
      </div>

      {/* System Tray & Aero Peek */}
      <div className="ml-auto flex items-center h-full">
        <div className={`px-2 sm:px-3 flex items-center gap-2 sm:gap-3 border-l h-full text-white text-[11px] ${
          isWin7
            ? 'border-white/20 bg-slate-900/40'
            : 'border-white/10 bg-[#0d3b9c]/30 shadow-[inset_2px_0_4px_rgba(0,0,0,0.2)]'
        }`}>
          <button
            onClick={() => {
              playClickSFX();
              onToggleCRT();
            }}
            className={`px-2 py-0.5 rounded flex items-center gap-1 font-bold border transition ${
              crtEnabled
                ? 'bg-[#22FF66]/20 text-[#22FF66] border-[#22FF66]/40'
                : 'bg-black/20 text-white/60 border-white/10'
            }`}
            title="Toggle CRT Scanlines"
          >
            <Tv className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">CRT</span>
          </button>

          <button
            onClick={() => {
              if (onToggleSound) onToggleSound();
            }}
            className="hover:scale-110 active:scale-95 transition cursor-pointer p-0.5 rounded hover:bg-white/10"
            title={soundEnabled ? 'System SFX Enabled (Click to Mute)' : 'System SFX Muted (Click to Enable)'}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-sky-200" />
            ) : (
              <VolumeX className="w-4 h-4 text-red-400" />
            )}
          </button>

          {/* Clock & Date */}
          <div className="flex flex-col items-end leading-none font-mono">
            <span className="font-bold">{currentTime || '10:42 PM'}</span>
            {isWin7 && <span className="text-[9px] text-slate-300 mt-0.5">{currentDate}</span>}
          </div>
        </div>

        {/* Windows 7 Aero Peek (Show Desktop) Strip */}
        {isWin7 && (
          <button
            onClick={() => {
              playClickSFX();
              if (onMinimizeAll) onMinimizeAll();
            }}
            className="w-3 sm:w-3.5 h-full bg-white/10 hover:bg-white/30 border-l border-white/30 cursor-pointer transition"
            title="Show Desktop (Aero Peek)"
          />
        )}
      </div>
    </div>
  );
};
