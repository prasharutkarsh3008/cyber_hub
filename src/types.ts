export interface Track {
  id: string;
  youtubeId: string;
  title: string;
  artist: string;
  album?: string;
  duration: number; // in seconds
  kbps?: number;
}

export type WindowId = 
  | 'winamp'
  | 'playlist'
  | 'equalizer'
  | 'video'
  | 'mycomputer'
  | 'ie'
  | 'msn'
  | 'minesweeper'
  | 'paint'
  | 'notepad'
  | 'cs16'
  | 'cafe_admin'
  | 'settings'
  | 'linkedin';

export type ThemeId = 
  | 'bliss' 
  | 'royale' 
  | 'olive' 
  | 'metallic'
  | 'zune' 
  | 'win7_aero'
  | 'win7_dark'
  | 'win7_amber'
  | 'cyber' 
  | 'matrix' 
  | 'win98' 
  | 'sunset';

export type OSVersion = 'xp' | 'win7';

export type SoundScheme = 'xp' | 'win7' | 'cyber' | 'mute';
export type AeroGlassIntensity = 'low' | 'medium' | 'high' | 'hyper';
export type TaskbarStyle = 'combined' | 'classic';

export interface OSSettings {
  osVersion: OSVersion;
  soundScheme: SoundScheme;
  aeroGlassIntensity: AeroGlassIntensity;
  taskbarStyle: TaskbarStyle;
  showGadgets: boolean;
  windowAnimations: boolean;
}

export interface SystemTheme {
  id: ThemeId;
  name: string;
  description: string;
  defaultWallpaperUrl: string;
  taskbarBg: string;
  startButtonBg: string;
  windowHeaderBg: string;
  accentColor: string;
  fontFamily?: string;
}

export interface WindowState {
  id: WindowId;
  title: string;
  icon: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  position: { x: number; y: number };
  size: { width: number; height: number };
  zIndex: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'friend' | 'system';
  friendId?: string;
  text: string;
  timestamp: string;
  isNudge?: boolean;
}

export interface Friend {
  id: string;
  name: string;
  status: 'Online' | 'Busy' | 'Away' | 'Offline';
  customStatus: string;
  avatar: string;
}

export interface CafeOrder {
  id: string;
  item: string;
  price: number;
  time: string;
  status: 'Pending' | 'Preparing' | 'Delivered';
}
