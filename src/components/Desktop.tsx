import React, { useState, useEffect } from 'react';
import { WindowId, OSVersion } from '../types';
import { playClickSFX } from '../services/audioService';
import { sessionTracker } from '../services/sessionService';
import { DesktopGadgets } from './DesktopGadgets';
import { RefreshCw, Sparkles, FileText, Layers, CheckCircle2, Users, Linkedin } from 'lucide-react';

interface DesktopProps {
  onOpenWindow: (id: WindowId) => void;
  activeWindowId: WindowId | null;
  wallpaper: string;
  osVersion?: OSVersion;
  onChangeOSVersion?: (os: OSVersion) => void;
  showGadgets?: boolean;
}

const DEFAULT_DESKTOP_ICONS: { id: WindowId; label: string; iconUrl: string }[] = [
  {
    id: 'winamp',
    label: 'Winamp 2.9 Media Player',
    iconUrl: 'https://win98icons.alexmeub.com/icons/png/cd_audio_cd_a-2.png',
  },
  {
    id: 'playlist',
    label: 'Playlist Manager',
    iconUrl: 'https://win98icons.alexmeub.com/icons/png/directory_open_file_mydocs-4.png',
  },
  {
    id: 'mycomputer',
    label: 'My Computer (PC-04)',
    iconUrl: 'https://win98icons.alexmeub.com/icons/png/computer_explorer-4.png',
  },
  {
    id: 'linkedin',
    label: 'Prashar Utkarsh (LinkedIn)',
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/174/174857.png',
  },
  {
    id: 'ie',
    label: 'Internet Explorer 6',
    iconUrl: 'https://win98icons.alexmeub.com/icons/png/msie2-2.png',
  },
  {
    id: 'msn',
    label: 'MSN Messenger',
    iconUrl: 'https://win98icons.alexmeub.com/icons/png/netmeeting-0.png',
  },
  {
    id: 'minesweeper',
    label: 'Minesweeper Game',
    iconUrl: 'https://win98icons.alexmeub.com/icons/png/game_mine_1-0.png',
  },
  {
    id: 'paint',
    label: 'Paint XP',
    iconUrl: 'https://win98icons.alexmeub.com/icons/png/paint_file-2.png',
  },
  {
    id: 'notepad',
    label: 'Notepad',
    iconUrl: 'https://win98icons.alexmeub.com/icons/png/notepad-5.png',
  },
  {
    id: 'cs16',
    label: 'Counter-Strike 1.6',
    iconUrl: 'https://win98icons.alexmeub.com/icons/png/joystick-0.png',
  },
  {
    id: 'cafe_admin',
    label: 'Cafe Canteen & Bill',
    iconUrl: 'https://win98icons.alexmeub.com/icons/png/calculator-0.png',
  },
  {
    id: 'settings',
    label: 'Control Panel Settings',
    iconUrl: 'https://win98icons.alexmeub.com/icons/png/settings_gear-0.png',
  },
];

export const Desktop: React.FC<DesktopProps> = ({
  onOpenWindow,
  wallpaper,
  osVersion = 'xp',
  onChangeOSVersion,
  showGadgets = true,
}) => {
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [gadgetsVisible, setGadgetsVisible] = useState(showGadgets);
  const [bgImg, setBgImg] = useState(wallpaper);
  const [showOSToast, setShowOSToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Drag and Drop State Handler for Icons Rearrangement
  const [icons, setIcons] = useState<{ id: WindowId; label: string; iconUrl: string }[]>(() => {
    try {
      const saved = localStorage.getItem('desktop_icons_order_v3');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length >= 10) return parsed;
      }
    } catch (e) {}
    return DEFAULT_DESKTOP_ICONS;
  });

  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  // Real Active Session IDs Online Counter
  const [activeSessionsCount, setActiveSessionsCount] = useState<number>(1);
  const [activeSessionIds, setActiveSessionIds] = useState<string[]>([]);

  useEffect(() => {
    const unsubscribe = sessionTracker.subscribe((count, ids) => {
      setActiveSessionsCount(count);
      setActiveSessionIds(ids);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    setBgImg(wallpaper);
  }, [wallpaper]);

  useEffect(() => {
    setGadgetsVisible(showGadgets);
  }, [showGadgets]);

  useEffect(() => {
    if (osVersion === 'win7') {
      setToastMessage('✨ Upgraded to Windows 7 Aero Glass Framework');
    } else {
      setToastMessage('🌿 Switched to Windows XP Luna Classic Framework');
    }
    setShowOSToast(true);
    const timer = setTimeout(() => setShowOSToast(false), 3500);
    return () => clearTimeout(timer);
  }, [osVersion]);

  // Drag Handlers
  const handleDragStart = (e: React.DragEvent, index: number) => {
    e.dataTransfer.setData('text/plain', index.toString());
    e.dataTransfer.effectAllowed = 'move';
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === dropIndex) {
      setDraggedIndex(null);
      setDragOverIndex(null);
      return;
    }

    const updatedIcons = [...icons];
    const [movedItem] = updatedIcons.splice(draggedIndex, 1);
    updatedIcons.splice(dropIndex, 0, movedItem);

    setIcons(updatedIcons);
    try {
      localStorage.setItem('desktop_icons_order_v3', JSON.stringify(updatedIcons));
    } catch (err) {}

    setDraggedIndex(null);
    setDragOverIndex(null);
    playClickSFX();
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleResetIcons = () => {
    playClickSFX();
    setIcons(DEFAULT_DESKTOP_ICONS);
    try {
      localStorage.removeItem('desktop_icons_order_v3');
    } catch (e) {}
    if (contextMenu) setContextMenu(null);
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  const closeContextMenu = () => {
    if (contextMenu) setContextMenu(null);
  };

  return (
    <div
      onClick={closeContextMenu}
      onContextMenu={handleContextMenu}
      className="fixed inset-0 w-full h-full select-none overflow-hidden font-sans"
    >
      {/* 100% Full Screen Wallpaper Image Layer with Fallback */}
      <div className="fixed inset-0 w-full h-full z-0 overflow-hidden bg-slate-950 pointer-events-none">
        <img
          key={bgImg}
          src={bgImg}
          alt="Desktop Wallpaper"
          onError={() => {
            setBgImg('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&auto=format&fit=crop&q=80');
          }}
          className="w-full h-full object-cover object-center transition-all duration-700"
        />
        {/* Subtle Gradient Overlay for Contrast */}
        <div
          className={`absolute inset-0 transition-all duration-500 ${
            osVersion === 'win7'
              ? 'bg-gradient-to-t from-slate-950/40 via-transparent to-slate-950/20'
              : 'bg-gradient-to-t from-black/30 via-transparent to-black/10'
          }`}
        />
      </div>

      {/* CRT Scanline FX Layer */}
      <div
        className="fixed inset-0 pointer-events-none opacity-20 z-[1]"
        style={{
          backgroundImage: `linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))`,
          backgroundSize: '100% 4px, 4px 100%',
        }}
      />

      {/* OS Version Toast Banner */}
      {showOSToast && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 animate-bounce">
          <div className={`px-4 py-2 rounded-full text-xs font-bold text-white shadow-2xl flex items-center gap-2 border backdrop-blur-2xl ${
            osVersion === 'win7'
              ? 'bg-sky-950/90 border-sky-400 text-sky-200 shadow-[0_0_25px_rgba(56,189,248,0.6)]'
              : 'bg-blue-900/90 border-blue-400 text-blue-100 shadow-[0_0_25px_rgba(59,130,246,0.6)]'
          }`}>
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Desktop Main Container */}
      <div className="relative z-10 w-full h-full pb-14 p-4 sm:p-6 flex flex-col justify-between">
        {/* Top Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 w-full">
          <div className="flex items-center gap-2">
            <span className="text-white text-xs font-bold tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] bg-black/40 px-2.5 py-1 rounded-md backdrop-blur-md border border-white/10">
              Sunrise Cyber Cafe (PC-04)
            </span>

            {/* Real Active Session IDs Counter */}
            <div
              className="bg-black/60 backdrop-blur-md border border-emerald-400/40 px-3 py-1 rounded-md text-xs font-medium text-emerald-300 flex items-center gap-2 shadow-lg"
              title={`Total Active Session IDs: ${activeSessionsCount}\nYour Session ID: ${sessionTracker.getSessionId()}\nActive Session List: ${activeSessionIds.join(', ')}`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <Users className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="font-bold">
                {activeSessionsCount} {activeSessionsCount === 1 ? 'Active Session ID' : 'Active Session IDs'} Online
              </span>
            </div>
          </div>
        </div>

        {/* Desktop Icons Grid with Drag-and-Drop Handler */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 sm:gap-6 max-w-5xl my-auto">
          {icons.map((item, index) => {
            const isDragging = draggedIndex === index;
            const isTarget = dragOverIndex === index && draggedIndex !== index;

            return (
              <div
                key={item.id}
                draggable={true}
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDrop={(e) => handleDrop(e, index)}
                onDragEnd={handleDragEnd}
                onClick={(e) => {
                  e.stopPropagation();
                  playClickSFX();
                  onOpenWindow(item.id);
                }}
                className={`flex flex-col items-center group cursor-grab active:cursor-grabbing transition-all touch-manipulation relative rounded-xl p-1.5 ${
                  isDragging ? 'opacity-30 scale-90' : 'opacity-100'
                } ${
                  isTarget ? 'bg-sky-500/40 border-2 border-dashed border-sky-300 scale-105 shadow-[0_0_20px_rgba(56,189,248,0.8)]' : 'hover:scale-105 active:scale-95'
                }`}
                title={`Drag to rearrange • Double click to open ${item.label}`}
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-500/30 rounded-lg border border-white/20 flex items-center justify-center backdrop-blur-md shadow-lg group-hover:bg-blue-400/40 transition-all">
                  <img
                    src={item.iconUrl}
                    alt={item.label}
                    className="w-7 h-7 sm:w-8 sm:h-8 object-contain filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
                  />
                </div>
                <span className="text-white text-[11px] sm:text-xs mt-1.5 font-medium drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] text-center line-clamp-2 px-1">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Windows 7 Desktop Gadgets Panel */}
        {(osVersion === 'win7' || gadgetsVisible) && (
          <DesktopGadgets
            onOpenWindow={onOpenWindow}
            onCloseGadgets={() => setGadgetsVisible(false)}
          />
        )}
      </div>

      {/* Desktop Context Menu */}
      {contextMenu && (
        <div
          style={{ top: contextMenu.y, left: contextMenu.x }}
          className="fixed z-50 w-60 bg-slate-900/95 border border-white/20 rounded-lg shadow-2xl backdrop-blur-xl py-1 text-xs text-slate-100 divide-y divide-slate-800 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="py-1">
            <button
              onClick={() => {
                playClickSFX();
                if (onChangeOSVersion) {
                  onChangeOSVersion(osVersion === 'win7' ? 'xp' : 'win7');
                }
                closeContextMenu();
              }}
              className="w-full px-3 py-1.5 hover:bg-sky-600 hover:text-white flex items-center justify-between text-left font-bold text-sky-300"
            >
              <span className="flex items-center gap-2">
                <Layers className="w-3.5 h-3.5" />
                Switch OS Framework
              </span>
              <span className="text-[10px] opacity-70 uppercase font-mono">{osVersion}</span>
            </button>
            <button
              onClick={() => {
                playClickSFX();
                onOpenWindow('settings');
                closeContextMenu();
              }}
              className="w-full px-3 py-1.5 hover:bg-blue-600 hover:text-white flex items-center gap-2 text-left"
            >
              <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
              <span>Personalize & Themes</span>
            </button>
            <button
              onClick={() => {
                playClickSFX();
                onOpenWindow('linkedin');
                closeContextMenu();
              }}
              className="w-full px-3 py-1.5 hover:bg-blue-600 hover:text-white flex items-center gap-2 text-left font-semibold text-sky-200"
            >
              <Linkedin className="w-3.5 h-3.5 text-sky-400" />
              <span>Prashar Utkarsh LinkedIn</span>
            </button>
          </div>

          <div className="py-1">
            <button
              onClick={handleResetIcons}
              className="w-full px-3 py-1.5 hover:bg-blue-600 hover:text-white flex items-center gap-2 text-left"
            >
              <RefreshCw className="w-3.5 h-3.5 text-emerald-400" />
              <span>Auto-Arrange Desktop Icons</span>
            </button>
            <button
              onClick={() => {
                playClickSFX();
                setGadgetsVisible(!gadgetsVisible);
                closeContextMenu();
              }}
              className="w-full px-3 py-1.5 hover:bg-blue-600 hover:text-white flex items-center gap-2 text-left"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>{gadgetsVisible ? 'Hide Desktop Gadgets' : 'Show Desktop Gadgets'}</span>
            </button>
            <button
              onClick={() => {
                playClickSFX();
                closeContextMenu();
              }}
              className="w-full px-3 py-1.5 hover:bg-blue-600 hover:text-white flex items-center gap-2 text-left"
            >
              <RefreshCw className="w-3.5 h-3.5 text-sky-400" />
              <span>Refresh Desktop</span>
            </button>
          </div>

          <div className="py-1">
            <button
              onClick={() => {
                playClickSFX();
                onOpenWindow('notepad');
                closeContextMenu();
              }}
              className="w-full px-3 py-1.5 hover:bg-blue-600 hover:text-white flex items-center gap-2 text-left"
            >
              <FileText className="w-3.5 h-3.5 text-slate-300" />
              <span>New Text Document</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
