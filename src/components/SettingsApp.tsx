import React, { useState } from 'react';
import { ThemeId, SystemTheme, OSVersion } from '../types';
import { playClickSFX } from '../services/audioService';
import {
  Palette,
  Monitor,
  Volume2,
  VolumeX,
  CheckCircle,
  Image,
  Sparkles,
  RefreshCw,
  Link as LinkIcon,
  Check,
  Cpu,
  ArrowRight,
  Layers,
  Info,
  Linkedin,
} from 'lucide-react';

export const THEME_PRESETS: SystemTheme[] = [
  {
    id: 'bliss',
    name: 'Windows XP Bliss (Luna Blue)',
    description: 'The legendary 2001 Windows XP Luna Blue style with green Start button and blue taskbar.',
    defaultWallpaperUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&auto=format&fit=crop&q=80',
    taskbarBg: 'bg-[#1f5ec1]',
    startButtonBg: 'bg-gradient-to-r from-emerald-600 via-green-500 to-emerald-700',
    windowHeaderBg: 'bg-gradient-to-r from-blue-700 to-blue-900',
    accentColor: '#1f5ec1',
  },
  {
    id: 'win7_aero',
    name: 'Windows 7 Aero Glass Default',
    description: 'Real-world 2009 translucent glass titlebars with Aero Peek Superbar and glossy Start Orb.',
    defaultWallpaperUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&auto=format&fit=crop&q=80',
    taskbarBg: 'bg-slate-900/70 backdrop-blur-2xl border-t border-white/30',
    startButtonBg: 'bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-950',
    windowHeaderBg: 'bg-gradient-to-r from-sky-500/30 via-slate-800/60 to-sky-600/30',
    accentColor: '#38bdf8',
  },
  {
    id: 'win7_dark',
    name: 'Windows 7 Obsidian Dark Glass',
    description: 'Sleek dark smoked Aero Glass edition for modern workstation & night setups.',
    defaultWallpaperUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop&q=80',
    taskbarBg: 'bg-slate-950/90 backdrop-blur-2xl border-t border-sky-500/30',
    startButtonBg: 'bg-gradient-to-br from-sky-600 via-slate-800 to-slate-950',
    windowHeaderBg: 'bg-gradient-to-r from-slate-900 via-slate-950 to-sky-950 border-b border-sky-500/30',
    accentColor: '#0284c7',
  },
  {
    id: 'win7_amber',
    name: 'Windows 7 Architecture Warm Amber',
    description: 'Golden sunset glass theme with warm amber reflections and translucent borders.',
    defaultWallpaperUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1600&auto=format&fit=crop&q=80',
    taskbarBg: 'bg-amber-950/80 backdrop-blur-2xl border-t border-amber-400/40',
    startButtonBg: 'bg-gradient-to-br from-amber-500 via-orange-600 to-amber-950',
    windowHeaderBg: 'bg-gradient-to-r from-amber-900/60 via-slate-900/80 to-amber-950/60',
    accentColor: '#f59e0b',
  },
  {
    id: 'royale',
    name: 'Royale Energy Blue (Win XP MCE)',
    description: 'Sleek Windows Media Center Edition 2005 glossy blue theme.',
    defaultWallpaperUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop&q=80',
    taskbarBg: 'bg-gradient-to-r from-sky-800 to-blue-950',
    startButtonBg: 'bg-gradient-to-r from-sky-500 via-blue-600 to-sky-700',
    windowHeaderBg: 'bg-gradient-to-r from-sky-700 to-blue-900',
    accentColor: '#0284c7',
  },
  {
    id: 'olive',
    name: 'Olive Green Homestead (Win XP)',
    description: 'Warm earthy green theme from Windows XP original option presets.',
    defaultWallpaperUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1600&auto=format&fit=crop&q=80',
    taskbarBg: 'bg-gradient-to-r from-lime-900 to-emerald-950',
    startButtonBg: 'bg-gradient-to-r from-amber-600 to-yellow-600',
    windowHeaderBg: 'bg-gradient-to-r from-emerald-800 to-emerald-950',
    accentColor: '#15803d',
  },
  {
    id: 'metallic',
    name: 'Metallic Silver (Win XP 3rd Style)',
    description: 'Official sleek metallic silver theme released with Windows XP SP2.',
    defaultWallpaperUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1600&auto=format&fit=crop&q=80',
    taskbarBg: 'bg-gradient-to-r from-slate-400 via-slate-500 to-slate-600 text-black',
    startButtonBg: 'bg-gradient-to-r from-sky-600 via-slate-500 to-slate-700 text-white',
    windowHeaderBg: 'bg-gradient-to-r from-slate-500 via-slate-600 to-slate-800',
    accentColor: '#64748b',
  },
  {
    id: 'zune',
    name: 'Zune Matte Black & Orange',
    description: 'Official dark Zune theme released for Windows XP in 2006.',
    defaultWallpaperUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1600&auto=format&fit=crop&q=80',
    taskbarBg: 'bg-slate-950',
    startButtonBg: 'bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700',
    windowHeaderBg: 'bg-gradient-to-r from-slate-900 to-slate-950 border-t border-orange-500/50',
    accentColor: '#ea580c',
  },
  {
    id: 'cyber',
    name: 'Counter-Strike Cyber Cafe',
    description: 'Neon green HUD and dark metallic texture for gaming cafes.',
    defaultWallpaperUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1600&auto=format&fit=crop&q=80',
    taskbarBg: 'bg-slate-950 border-t border-[#22FF66]/30',
    startButtonBg: 'bg-gradient-to-r from-[#22FF66] to-emerald-600 text-black',
    windowHeaderBg: 'bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950',
    accentColor: '#22FF66',
  },
  {
    id: 'matrix',
    name: 'Matrix Cyber Code',
    description: 'Monochrome terminal hacker grid with phosphor green glow.',
    defaultWallpaperUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1600&auto=format&fit=crop&q=80',
    taskbarBg: 'bg-black border-t border-green-500/40',
    startButtonBg: 'bg-green-600 text-black',
    windowHeaderBg: 'bg-gradient-to-r from-green-950 to-black',
    accentColor: '#10b981',
  },
  {
    id: 'win98',
    name: 'Classic Windows 98 Teal',
    description: 'Original 1998 retro desktop with standard classic grey taskbar.',
    defaultWallpaperUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1600&auto=format&fit=crop&q=80',
    taskbarBg: 'bg-slate-300 text-black border-t-2 border-white',
    startButtonBg: 'bg-slate-300 text-black border-2 border-white font-bold',
    windowHeaderBg: 'bg-gradient-to-r from-blue-900 to-cyan-800',
    accentColor: '#0f766e',
  },
  {
    id: 'sunset',
    name: 'Synthwave 80s Sunset',
    description: 'Outrun neon pink, magenta & purple grid aesthetics.',
    defaultWallpaperUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1600&auto=format&fit=crop&q=80',
    taskbarBg: 'bg-gradient-to-r from-purple-950 via-fuchsia-950 to-pink-950',
    startButtonBg: 'bg-gradient-to-r from-fuchsia-600 to-pink-600',
    windowHeaderBg: 'bg-gradient-to-r from-purple-900 to-pink-900',
    accentColor: '#d946ef',
  },
];

export const WALLPAPER_GALLERY = [
  { name: 'Windows 7 Aero Glass Default', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&auto=format&fit=crop&q=80', tag: 'Aero 7' },
  { name: 'Windows XP Bliss Green Hill', url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&auto=format&fit=crop&q=80', tag: 'Classic XP' },
  { name: 'Autumn Red Forest', url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1600&auto=format&fit=crop&q=80', tag: 'Nature' },
  { name: 'Red Moon Desert', url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1600&auto=format&fit=crop&q=80', tag: 'Retro' },
  { name: 'Royale Energy Blue', url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop&q=80', tag: 'Abstract' },
  { name: 'Cyber Matrix Code', url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1600&auto=format&fit=crop&q=80', tag: 'Matrix' },
  { name: 'Cyber Cafe Night 2004', url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1600&auto=format&fit=crop&q=80', tag: 'Gaming' },
  { name: 'Synthwave Neon Sun', url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1600&auto=format&fit=crop&q=80', tag: '80s Synth' },
  { name: 'Classic Windows 98 Teal', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1600&auto=format&fit=crop&q=80', tag: 'Win98' },
  { name: 'Deep Space Nebula', url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&auto=format&fit=crop&q=80', tag: 'Space' },
];

interface SettingsAppProps {
  currentTheme: ThemeId;
  onSelectTheme: (themeId: ThemeId) => void;
  currentWallpaper: string;
  onChangeWallpaper: (url: string) => void;
  crtEnabled: boolean;
  onToggleCRT: (enabled: boolean) => void;
  soundEnabled: boolean;
  onToggleSound: (enabled: boolean) => void;
  showTicker: boolean;
  onToggleTicker: (show: boolean) => void;
  osVersion?: OSVersion;
  onChangeOSVersion?: (os: OSVersion) => void;
  soundScheme?: 'xp' | 'win7' | 'cyber' | 'mute';
  onChangeSoundScheme?: (scheme: 'xp' | 'win7' | 'cyber' | 'mute') => void;
  aeroGlassIntensity?: 'low' | 'medium' | 'high' | 'hyper';
  onChangeAeroGlassIntensity?: (intensity: 'low' | 'medium' | 'high' | 'hyper') => void;
  taskbarStyle?: 'combined' | 'classic';
  onChangeTaskbarStyle?: (style: 'combined' | 'classic') => void;
  showGadgets?: boolean;
  onToggleGadgets?: (show: boolean) => void;
}

export const SettingsApp: React.FC<SettingsAppProps> = ({
  currentTheme,
  onSelectTheme,
  currentWallpaper,
  onChangeWallpaper,
  crtEnabled,
  onToggleCRT,
  soundEnabled,
  onToggleSound,
  showTicker,
  onToggleTicker,
  osVersion = 'xp',
  onChangeOSVersion,
  soundScheme = 'win7',
  onChangeSoundScheme,
  aeroGlassIntensity = 'high',
  onChangeAeroGlassIntensity,
  taskbarStyle = 'combined',
  onChangeTaskbarStyle,
  showGadgets = true,
  onToggleGadgets,
}) => {
  const [activeTab, setActiveTab] = useState<'os_version' | 'themes' | 'wallpaper' | 'display' | 'audio' | 'about'>('os_version');
  const [customWallpaperInput, setCustomWallpaperInput] = useState('');

  const handleSelectThemeOnly = (theme: SystemTheme, setMatchingWallpaper = false) => {
    playClickSFX();
    onSelectTheme(theme.id);
    
    // Auto-sync OS framework based on theme selection
    if (onChangeOSVersion) {
      if (theme.id.startsWith('win7')) {
        onChangeOSVersion('win7');
      } else {
        onChangeOSVersion('xp');
      }
    }

    if (setMatchingWallpaper) {
      onChangeWallpaper(theme.defaultWallpaperUrl);
    }
  };

  const handleApplyCustomWallpaper = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customWallpaperInput.trim()) return;
    playClickSFX();
    onChangeWallpaper(customWallpaperInput.trim());
  };

  return (
    <div className="flex-1 bg-slate-900 text-slate-100 font-sans flex flex-col justify-between p-4 overflow-y-auto select-none h-full">
      {/* Settings Navigation Header */}
      <div className="flex items-center gap-2 border-b border-slate-700 pb-3 mb-4 shrink-0 overflow-x-auto">
        <button
          onClick={() => {
            playClickSFX();
            setActiveTab('os_version');
          }}
          className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition ${
            activeTab === 'os_version'
              ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow'
              : 'bg-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <Cpu className="w-4 h-4 text-sky-300" />
          <span>OS Framework Upgrade</span>
        </button>

        <button
          onClick={() => {
            playClickSFX();
            setActiveTab('themes');
          }}
          className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition ${
            activeTab === 'themes'
              ? 'bg-blue-600 text-white shadow'
              : 'bg-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <Palette className="w-4 h-4" />
          <span>Color Themes</span>
        </button>

        <button
          onClick={() => {
            playClickSFX();
            setActiveTab('wallpaper');
          }}
          className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition ${
            activeTab === 'wallpaper'
              ? 'bg-blue-600 text-white shadow'
              : 'bg-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <Image className="w-4 h-4" />
          <span>Wallpapers Gallery</span>
        </button>

        <button
          onClick={() => {
            playClickSFX();
            setActiveTab('display');
          }}
          className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition ${
            activeTab === 'display'
              ? 'bg-blue-600 text-white shadow'
              : 'bg-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <Monitor className="w-4 h-4" />
          <span>Display & CRT FX</span>
        </button>

        <button
          onClick={() => {
            playClickSFX();
            setActiveTab('audio');
          }}
          className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition ${
            activeTab === 'audio'
              ? 'bg-blue-600 text-white shadow'
              : 'bg-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <Volume2 className="w-4 h-4" />
          <span>Audio & Sounds</span>
        </button>

        <button
          onClick={() => {
            playClickSFX();
            setActiveTab('about');
          }}
          className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition ${
            activeTab === 'about'
              ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow'
              : 'bg-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <Info className="w-4 h-4 text-sky-300" />
          <span>About & Credits</span>
        </button>
      </div>

      {/* TAB 0: OS FRAMEWORK SELECTION (WINDOWS XP vs WINDOWS 7) */}
      {activeTab === 'os_version' && (
        <div className="flex-1 space-y-4">
          <div className="bg-gradient-to-r from-sky-950 via-blue-950 to-slate-900 border border-sky-800/60 p-4 rounded-xl text-xs text-sky-200 space-y-2">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Layers className="w-5 h-5 text-sky-400" />
              <span>Operating System Framework Switcher</span>
            </div>
            <p>
              Switch between the iconic <strong>Windows XP Luna (2001)</strong> retro environment and the real-world <strong>Windows 7 Aero Glass (2009)</strong> operating system framework with glass translucency, Start Orb, and Superbar!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Windows 7 Aero Option */}
            <div
              onClick={() => {
                playClickSFX();
                if (onChangeOSVersion) onChangeOSVersion('win7');
              }}
              className={`p-4 rounded-xl border-2 cursor-pointer transition flex flex-col justify-between gap-4 relative overflow-hidden ${
                osVersion === 'win7'
                  ? 'bg-gradient-to-br from-sky-950/90 via-slate-900 to-blue-950 border-sky-400 shadow-[0_0_25px_rgba(56,189,248,0.4)] ring-2 ring-sky-400'
                  : 'bg-slate-800/80 hover:bg-slate-700/80 border-slate-700'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-base text-white flex items-center gap-2">
                    <span className="text-xl">🪟</span> Windows 7 Aero Glass
                  </span>
                  {osVersion === 'win7' && (
                    <span className="bg-sky-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow">
                      <Check className="w-3 h-3" /> ACTIVE OS
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Real-world Windows 7 Aero Glass UX featuring translucent window borders, glossy red close buttons, Windows 7 Start Orb, 2-column Start Menu with search, and Aero Peek Superbar.
                </p>
              </div>

              <div className="h-20 rounded-lg bg-cover bg-center border border-white/20 relative flex items-end p-2"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80')` }}
              >
                <div className="w-full bg-slate-900/80 backdrop-blur-md p-1.5 rounded text-[10px] text-sky-300 font-bold flex items-center justify-between">
                  <span>Aero Glass & Start Orb</span>
                  <span className="text-white">2009 Edition</span>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  playClickSFX();
                  if (onChangeOSVersion) onChangeOSVersion('win7');
                }}
                className={`w-full py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-2 transition ${
                  osVersion === 'win7'
                    ? 'bg-sky-500 text-white shadow'
                    : 'bg-slate-700 hover:bg-sky-600 text-white'
                }`}
              >
                <span>{osVersion === 'win7' ? 'Currently Running Windows 7' : 'Upgrade to Windows 7 Aero'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Windows XP Option */}
            <div
              onClick={() => {
                playClickSFX();
                if (onChangeOSVersion) onChangeOSVersion('xp');
              }}
              className={`p-4 rounded-xl border-2 cursor-pointer transition flex flex-col justify-between gap-4 relative overflow-hidden ${
                osVersion === 'xp'
                  ? 'bg-gradient-to-br from-blue-950/90 via-slate-900 to-indigo-950 border-blue-400 shadow-[0_0_25px_rgba(59,130,246,0.4)] ring-2 ring-blue-400'
                  : 'bg-slate-800/80 hover:bg-slate-700/80 border-slate-700'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-base text-white flex items-center gap-2">
                    <span className="text-xl">💻</span> Windows XP Luna (Classic)
                  </span>
                  {osVersion === 'xp' && (
                    <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow">
                      <Check className="w-3 h-3" /> ACTIVE OS
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  The iconic 2001 Windows XP Luna Blue interface with green Start button, classic titlebar gradients, retro cyber cafe aesthetic, and original XP Start Menu.
                </p>
              </div>

              <div className="h-20 rounded-lg bg-cover bg-center border border-white/20 relative flex items-end p-2"
                style={{ backgroundImage: `url('https://wallpaperaccess.com/full/1633512.jpg')` }}
              >
                <div className="w-full bg-blue-900/80 backdrop-blur-md p-1.5 rounded text-[10px] text-green-300 font-bold flex items-center justify-between">
                  <span>Luna Blue & Green Start</span>
                  <span className="text-white">2001 Retro</span>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  playClickSFX();
                  if (onChangeOSVersion) onChangeOSVersion('xp');
                }}
                className={`w-full py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-2 transition ${
                  osVersion === 'xp'
                    ? 'bg-blue-600 text-white shadow'
                    : 'bg-slate-700 hover:bg-blue-600 text-white'
                }`}
              >
                <span>{osVersion === 'xp' ? 'Currently Running Windows XP' : 'Switch to Windows XP Luna'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Additional OS Framework Settings & Fine-tuning */}
          <div className="bg-slate-800/90 border border-slate-700 p-4 rounded-xl space-y-4">
            <div className="font-bold text-sm text-sky-300 border-b border-slate-700 pb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span>OS Framework Fine-Tuning & Aero Options</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {/* Option 1: Aero Glass Transparency */}
              <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-700 flex flex-col justify-between gap-2">
                <div>
                  <span className="font-bold text-white block">Aero Glass Blur Intensity</span>
                  <span className="text-slate-400 text-[11px]">Translucency and glass reflection depth</span>
                </div>
                <div className="flex items-center gap-1 mt-2">
                  {(['low', 'medium', 'high', 'hyper'] as const).map((level) => (
                    <button
                      key={level}
                      onClick={() => {
                        playClickSFX();
                        if (onChangeAeroGlassIntensity) onChangeAeroGlassIntensity(level);
                      }}
                      className={`flex-1 py-1 rounded text-[10px] font-bold uppercase transition ${
                        aeroGlassIntensity === level
                          ? 'bg-sky-500 text-white shadow'
                          : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Option 2: Taskbar Superbar Style */}
              <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-700 flex flex-col justify-between gap-2">
                <div>
                  <span className="font-bold text-white block">Taskbar Button Style</span>
                  <span className="text-slate-400 text-[11px]">Windows 7 Combined Icons vs XP Text Labels</span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() => {
                      playClickSFX();
                      if (onChangeTaskbarStyle) onChangeTaskbarStyle('combined');
                    }}
                    className={`flex-1 py-1 rounded text-[11px] font-bold transition ${
                      taskbarStyle === 'combined'
                        ? 'bg-sky-500 text-white shadow'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    Win7 Superbar
                  </button>
                  <button
                    onClick={() => {
                      playClickSFX();
                      if (onChangeTaskbarStyle) onChangeTaskbarStyle('classic');
                    }}
                    className={`flex-1 py-1 rounded text-[11px] font-bold transition ${
                      taskbarStyle === 'classic'
                        ? 'bg-blue-600 text-white shadow'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    XP Wide Labels
                  </button>
                </div>
              </div>

              {/* Option 3: Desktop Gadgets Sidebar */}
              <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-700 flex items-center justify-between gap-2">
                <div>
                  <span className="font-bold text-white block">Windows 7 Desktop Gadgets</span>
                  <span className="text-slate-400 text-[11px]">Analog Clock, CPU/RAM Meter & Cafe Widget</span>
                </div>
                <button
                  onClick={() => {
                    playClickSFX();
                    if (onToggleGadgets) onToggleGadgets(!showGadgets);
                  }}
                  className={`px-3 py-1.5 rounded font-bold text-xs transition shrink-0 ${
                    showGadgets ? 'bg-emerald-600 text-white shadow' : 'bg-slate-700 text-slate-400'
                  }`}
                >
                  {showGadgets ? 'GADGETS ON' : 'OFF'}
                </button>
              </div>

              {/* Option 4: Sound Scheme */}
              <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-700 flex flex-col justify-between gap-2">
                <div>
                  <span className="font-bold text-white block">OS Sound Scheme</span>
                  <span className="text-slate-400 text-[11px]">Chimes and startup sound theme</span>
                </div>
                <div className="flex items-center gap-1 mt-2">
                  {(['win7', 'xp', 'cyber', 'mute'] as const).map((scheme) => (
                    <button
                      key={scheme}
                      onClick={() => {
                        playClickSFX();
                        if (onChangeSoundScheme) onChangeSoundScheme(scheme);
                      }}
                      className={`flex-1 py-1 rounded text-[10px] font-bold uppercase transition ${
                        soundScheme === scheme
                          ? 'bg-sky-500 text-white shadow'
                          : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {scheme}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 1: THEMES SELECTION */}
      {activeTab === 'themes' && (
        <div className="flex-1 space-y-4">
          <div className="bg-blue-950/40 border border-blue-800/60 p-3 rounded-lg text-xs text-blue-200 flex items-center justify-between">
            <span>
              💡 <strong>Independent Themes & Wallpapers:</strong> Theme changes taskbar colors, start button & window headers without overriding your chosen wallpaper!
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {THEME_PRESETS.map((preset) => {
              const isSelected = currentTheme === preset.id;
              return (
                <div
                  key={preset.id}
                  className={`p-3 rounded-lg border transition flex flex-col justify-between gap-3 ${
                    isSelected
                      ? 'bg-blue-950/70 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)] ring-1 ring-blue-400'
                      : 'bg-slate-800/70 hover:bg-slate-700/80 border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-sm text-white flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-yellow-400" />
                        {preset.name}
                      </span>
                      {isSelected && (
                        <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow">
                          <Check className="w-3 h-3" /> ACTIVE
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{preset.description}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleSelectThemeOnly(preset, false)}
                      className={`flex-1 py-1.5 rounded text-xs font-bold transition flex items-center justify-center gap-1 ${
                        isSelected
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-700 hover:bg-blue-600 text-slate-200 hover:text-white'
                      }`}
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>{isSelected ? 'Theme Active' : 'Apply Colors'}</span>
                    </button>

                    <button
                      onClick={() => handleSelectThemeOnly(preset, true)}
                      className="px-2.5 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white rounded text-xs font-bold transition flex items-center gap-1"
                      title="Apply theme colors AND reset wallpaper to theme default"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>+ Wallpaper</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: WALLPAPERS GALLERY */}
      {activeTab === 'wallpaper' && (
        <div className="flex-1 space-y-4">
          {/* Custom URL Input Bar */}
          <form onSubmit={handleApplyCustomWallpaper} className="bg-slate-800 p-3 rounded-lg border border-slate-700 flex flex-col sm:flex-row gap-2">
            <input
              type="url"
              placeholder="Paste custom wallpaper image URL (e.g., https://...)"
              value={customWallpaperInput}
              onChange={(e) => setCustomWallpaperInput(e.target.value)}
              className="flex-1 bg-black/50 border border-slate-600 rounded px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white px-4 py-1.5 rounded text-xs font-bold flex items-center justify-center gap-1.5 transition shrink-0"
            >
              <LinkIcon className="w-3.5 h-3.5" />
              <span>Set Custom URL</span>
            </button>
          </form>

          {/* Wallpaper Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {WALLPAPER_GALLERY.map((item, idx) => {
              const isSelected = currentWallpaper === item.url;
              return (
                <div
                  key={idx}
                  onClick={() => {
                    playClickSFX();
                    onChangeWallpaper(item.url);
                  }}
                  className={`group relative h-28 rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-blue-500 ring-2 ring-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.5)] scale-[1.02]'
                      : 'border-slate-700 hover:border-slate-500 hover:scale-[1.01]'
                  }`}
                >
                  <img src={item.url} alt={item.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-2 flex flex-col justify-end">
                    <span className="text-white text-[11px] font-bold truncate drop-shadow">{item.name}</span>
                    <span className="text-[9px] text-blue-300 font-medium">{item.tag}</span>
                  </div>
                  {isSelected && (
                    <div className="absolute top-1.5 right-1.5 bg-blue-600 text-white p-1 rounded-full shadow">
                      <Check className="w-3 h-3" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: DISPLAY & CRT */}
      {activeTab === 'display' && (
        <div className="flex-1 space-y-4">
          <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-bold text-sm text-white">CRT Monitor Scanline Overlay</div>
                <div className="text-xs text-slate-400">Toggles retro CRT glass scanlines and RGB color phosphor bloom</div>
              </div>
              <button
                onClick={() => {
                  playClickSFX();
                  onToggleCRT(!crtEnabled);
                }}
                className={`px-4 py-2 rounded-lg font-bold text-xs transition ${
                  crtEnabled ? 'bg-emerald-600 text-white shadow' : 'bg-slate-700 text-slate-400'
                }`}
              >
                {crtEnabled ? 'CRT ENABLED' : 'DISABLED'}
              </button>
            </div>

            <div className="border-t border-slate-700 pt-4 flex items-center justify-between">
              <div>
                <div className="font-bold text-sm text-white">Cyber Cafe News Ticker</div>
                <div className="text-xs text-slate-400">Show or hide live quotes banner in taskbar</div>
              </div>
              <button
                onClick={() => {
                  playClickSFX();
                  onToggleTicker(!showTicker);
                }}
                className={`px-4 py-2 rounded-lg font-bold text-xs transition ${
                  showTicker ? 'bg-blue-600 text-white shadow' : 'bg-slate-700 text-slate-400'
                }`}
              >
                {showTicker ? 'TICKER SHOWN' : 'HIDDEN'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: AUDIO & SOUNDS */}
      {activeTab === 'audio' && (
        <div className="flex-1 space-y-4">
          <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex items-center justify-between">
            <div>
              <div className="font-bold text-sm text-white">Retro System Sound Effects (SFX)</div>
              <div className="text-xs text-slate-400">Click sounds, window focus tones, and retro button feedback</div>
            </div>
            <button
              onClick={() => {
                playClickSFX();
                onToggleSound(!soundEnabled);
              }}
              className={`px-4 py-2 rounded-lg font-bold text-xs flex items-center gap-2 transition ${
                soundEnabled ? 'bg-blue-600 text-white shadow' : 'bg-slate-700 text-slate-400'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span>{soundEnabled ? 'SFX ENABLED' : 'MUTED'}</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 5: ABOUT & CREDITS */}
      {activeTab === 'about' && (
        <div className="flex-1 space-y-4">
          <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-sky-950 p-5 rounded-2xl border border-sky-500/40 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-700/80 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center text-2xl shadow-lg border border-white/20">
                  💻
                </div>
                <div>
                  <h3 className="font-bold text-base text-white tracking-wide">
                    Sunrise Cyber Cafe Workstation (PC-04)
                  </h3>
                  <p className="text-xs text-sky-300">
                    Windows XP & Windows 7 Retro Operating System Web Experience
                  </p>
                </div>
              </div>
              <span className="bg-sky-900/60 text-sky-200 border border-sky-400/30 px-3 py-1 rounded-full text-[11px] font-bold">
                v3.5 Final
              </span>
            </div>

            {/* Designed by Card */}
            <div className="bg-slate-900/90 p-4 rounded-xl border border-sky-400/40 space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-sky-400">
                    Lead Creator & UI Architect
                  </span>
                  <h4 className="text-lg font-extrabold text-white flex items-center gap-2">
                    <span>Designed by Prashar Utkarsh in India 🇮🇳</span>
                  </h4>
                </div>
                <a
                  href="https://www.linkedin.com/in/utkarsh-prashar-7037081a3/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playClickSFX()}
                  className="bg-sky-600 hover:bg-sky-500 active:bg-sky-700 text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 shadow-lg transition duration-200 hover:scale-105 cursor-pointer"
                >
                  <Linkedin className="w-4 h-4 text-white" />
                  <span>Connect on LinkedIn</span>
                </a>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Crafted with passion for retro computing nostalgia, incorporating authentic Windows XP Luna Blue, Metallic Silver, and Windows 7 Aero Glass visual frameworks with real-time audio crossfading and session tracking.
              </p>
            </div>

            {/* System Info Table */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-900/70 p-3 rounded-lg border border-slate-700/80 space-y-1">
                <span className="text-slate-400 font-medium">OS Framework:</span>
                <span className="font-bold text-slate-100 block">Windows XP Luna & Windows 7 Aero</span>
              </div>
              <div className="bg-slate-900/70 p-3 rounded-lg border border-slate-700/80 space-y-1">
                <span className="text-slate-400 font-medium">Media Engine:</span>
                <span className="font-bold text-slate-100 block">Winamp 2.9 Web Synthesizer (25fps DJ Fade)</span>
              </div>
              <div className="bg-slate-900/70 p-3 rounded-lg border border-slate-700/80 space-y-1">
                <span className="text-slate-400 font-medium">Default Theme:</span>
                <span className="font-bold text-slate-100 block">Metallic Silver (Win XP SP2 Official)</span>
              </div>
              <div className="bg-slate-900/70 p-3 rounded-lg border border-slate-700/80 space-y-1">
                <span className="text-slate-400 font-medium">Session Engine:</span>
                <span className="font-bold text-slate-100 block">BroadcastChannel Active Session IDs</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
