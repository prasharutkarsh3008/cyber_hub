import React, { useState, useEffect } from 'react';
import { WindowId, WindowState, Track, OSVersion, ThemeId } from './types';
import { INITIAL_TRACKS, DEFAULT_PLAYLIST_ID } from './data/playlist';

import { BootScreen } from './components/BootScreen';
import { CRTOverlay } from './components/CRTOverlay';
import { WindowFrame } from './components/WindowFrame';
import { Desktop } from './components/Desktop';
import { Taskbar } from './components/Taskbar';
import { playOSSwitchSFX, setGlobalSoundEnabled } from './services/audioService';

import { WinampPlayer } from './components/WinampPlayer';
import { WinampPlaylist } from './components/WinampPlaylist';
import { WinampEqualizer } from './components/WinampEqualizer';
import { WinampVideo } from './components/WinampVideo';

import { MyComputer } from './components/MyComputer';
import { CafeAdmin } from './components/CafeAdmin';
import { InternetExplorer } from './components/InternetExplorer';
import { MSNMessenger } from './components/MSNMessenger';
import { Minesweeper } from './components/Minesweeper';
import { PaintApp } from './components/PaintApp';
import { NotepadApp } from './components/NotepadApp';
import { CounterStrike } from './components/CounterStrike';
import { SettingsApp } from './components/SettingsApp';
import { LinkedInApp } from './components/LinkedInApp';

export default function App() {
  const [isBooted, setIsBooted] = useState(false);
  const [crtEnabled, setCrtEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);

  useEffect(() => {
    setGlobalSoundEnabled(soundEnabled);
  }, [soundEnabled]);
  const [showTicker, setShowTicker] = useState(true);
  const [osVersion, setOsVersion] = useState<OSVersion>('xp');
  const [currentTheme, setCurrentTheme] = useState<ThemeId>('metallic');
  const [soundScheme, setSoundScheme] = useState<'xp' | 'win7' | 'cyber' | 'mute'>('win7');
  const [aeroGlassIntensity, setAeroGlassIntensity] = useState<'low' | 'medium' | 'high' | 'hyper'>('high');
  const [taskbarStyle, setTaskbarStyle] = useState<'combined' | 'classic'>('combined');
  const [showGadgets, setShowGadgets] = useState(true);

  const [activeWindowId, setActiveWindowId] = useState<WindowId | null>(null);
  const [highestZIndex, setHighestZIndex] = useState(100);

  // Music Player State
  const [tracks, setTracks] = useState<Track[]>(INITIAL_TRACKS);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [playlistId, setPlaylistId] = useState(DEFAULT_PLAYLIST_ID);

  const [wallpaper, setWallpaper] = useState(
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1600&auto=format&fit=crop&q=80' // Metallic Silver theme default
  );

  const handleChangeOSVersion = (newOS: OSVersion) => {
    setOsVersion(newOS);
    playOSSwitchSFX(newOS);

    if (newOS === 'win7') {
      setWallpaper('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&auto=format&fit=crop&q=80');
      setCurrentTheme('win7_aero');
      setShowGadgets(true);
      setSoundScheme('win7');
    } else {
      setWallpaper('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1600&auto=format&fit=crop&q=80');
      setCurrentTheme('metallic');
      setSoundScheme('xp');
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 640) {
      setWindows((prev) => ({
        ...prev,
        winamp: {
          ...prev.winamp,
          position: { x: 6, y: 10 },
        },
        playlist: {
          ...prev.playlist,
          position: { x: 6, y: 310 },
        },
      }));
    }
  }, []);

  const currentTrack = tracks[currentTrackIndex] || tracks[0];

  // Window Manager States
  const [windows, setWindows] = useState<Record<WindowId, WindowState>>({
    winamp: {
      id: 'winamp',
      title: 'Winamp 2.9 Media Player',
      icon: '💿',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      position: { x: 60, y: 40 },
      size: { width: 400, height: 320 },
      zIndex: 10,
    },
    playlist: {
      id: 'playlist',
      title: 'Winamp Playlist Editor',
      icon: '📜',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      position: { x: 480, y: 40 },
      size: { width: 440, height: 420 },
      zIndex: 9,
    },
    equalizer: {
      id: 'equalizer',
      title: 'Winamp 10-Band Equalizer',
      icon: '🎛️',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      position: { x: 60, y: 380 },
      size: { width: 380, height: 260 },
      zIndex: 8,
    },
    video: {
      id: 'video',
      title: 'Winamp Video Screen',
      icon: '📺',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      position: { x: 480, y: 480 },
      size: { width: 440, height: 300 },
      zIndex: 7,
    },
    mycomputer: {
      id: 'mycomputer',
      title: 'My Computer (PC-04)',
      icon: '💻',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      position: { x: 120, y: 80 },
      size: { width: 620, height: 480 },
      zIndex: 6,
    },
    ie: {
      id: 'ie',
      title: 'Internet Explorer 6.0',
      icon: '🌐',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      position: { x: 160, y: 100 },
      size: { width: 700, height: 500 },
      zIndex: 5,
    },
    msn: {
      id: 'msn',
      title: 'MSN Messenger 2004',
      icon: '💬',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      position: { x: 220, y: 120 },
      size: { width: 380, height: 520 },
      zIndex: 4,
    },
    minesweeper: {
      id: 'minesweeper',
      title: 'Minesweeper Game',
      icon: '💣',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      position: { x: 260, y: 140 },
      size: { width: 360, height: 420 },
      zIndex: 3,
    },
    paint: {
      id: 'paint',
      title: 'Paint XP',
      icon: '🎨',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      position: { x: 200, y: 90 },
      size: { width: 680, height: 500 },
      zIndex: 2,
    },
    notepad: {
      id: 'notepad',
      title: 'Notepad',
      icon: '📝',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      position: { x: 300, y: 160 },
      size: { width: 500, height: 380 },
      zIndex: 1,
    },
    cs16: {
      id: 'cs16',
      title: 'Counter-Strike 1.6 LAN Client',
      icon: '🎯',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      position: { x: 100, y: 60 },
      size: { width: 720, height: 520 },
      zIndex: 12,
    },
    cafe_admin: {
      id: 'cafe_admin',
      title: 'Cafe Canteen & Bill Calculator',
      icon: '☕',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      position: { x: 280, y: 110 },
      size: { width: 600, height: 520 },
      zIndex: 11,
    },
    settings: {
      id: 'settings',
      title: 'Control Panel Settings & OS Switcher',
      icon: '⚙️',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      position: { x: 180, y: 80 },
      size: { width: 660, height: 520 },
      zIndex: 13,
    },
    linkedin: {
      id: 'linkedin',
      title: 'LinkedIn Profile - Prashar Utkarsh',
      icon: '💼',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      position: { x: 220, y: 70 },
      size: { width: 640, height: 560 },
      zIndex: 14,
    },
  });

  const handleOpenWindow = (id: WindowId) => {
    const nextZ = highestZIndex + 1;
    setHighestZIndex(nextZ);
    setActiveWindowId(id);

    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        isOpen: true,
        isMinimized: false,
        zIndex: nextZ,
      },
    }));
  };

  const handleCloseWindow = (id: WindowId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        isOpen: false,
      },
    }));
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  };

  const handleMinimizeWindow = (id: WindowId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        isMinimized: true,
      },
    }));
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  };

  const handleMaximizeWindow = (id: WindowId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        isMaximized: !prev[id].isMaximized,
      },
    }));
  };

  const handleFocusWindow = (id: WindowId) => {
    const nextZ = highestZIndex + 1;
    setHighestZIndex(nextZ);
    setActiveWindowId(id);

    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        zIndex: nextZ,
      },
    }));
  };

  const handleToggleMinimize = (id: WindowId) => {
    if (windows[id].isMinimized) {
      handleFocusWindow(id);
      setWindows((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          isMinimized: false,
        },
      }));
    } else if (activeWindowId === id) {
      handleMinimizeWindow(id);
    } else {
      handleFocusWindow(id);
    }
  };

  const handleMinimizeAll = () => {
    setWindows((prev) => {
      const updated = { ...prev };
      (Object.keys(updated) as WindowId[]).forEach((key) => {
        updated[key] = { ...updated[key], isMinimized: true };
      });
      return updated;
    });
    setActiveWindowId(null);
  };

  const handleTrackSelect = (track: Track) => {
    const idx = tracks.findIndex((t) => t.id === track.id);
    if (idx !== -1) {
      setCurrentTrackIndex(idx);
    } else {
      setTracks((prev) => [...prev, track]);
      setCurrentTrackIndex(tracks.length);
    }
  };

  const handleNextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
  };

  const handlePrevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
  };

  const handleAddTrack = (track: Track) => {
    setTracks((prev) => [...prev, track]);
  };

  const handleRemoveTrack = (trackId: string) => {
    if (tracks.length <= 1) return;
    setTracks((prev) => prev.filter((t) => t.id !== trackId));
    if (currentTrackIndex >= tracks.length - 1) {
      setCurrentTrackIndex(0);
    }
  };

  if (!isBooted) {
    return <BootScreen onBootComplete={() => setIsBooted(true)} />;
  }

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden bg-black select-none">
      {/* Optional CRT Scanlines Effect Overlay */}
      {crtEnabled && <CRTOverlay />}

      {/* Main OS Desktop Canvas */}
      <Desktop
        onOpenWindow={handleOpenWindow}
        activeWindowId={activeWindowId}
        wallpaper={wallpaper}
        osVersion={osVersion}
        onChangeOSVersion={handleChangeOSVersion}
        showGadgets={showGadgets}
      />

      {/* WINDOW 1: WINAMP MEDIA PLAYER */}
      {windows.winamp.isOpen && (
        <WindowFrame
          windowState={windows.winamp}
          onClose={handleCloseWindow}
          onMinimize={handleMinimizeWindow}
          onMaximize={handleMaximizeWindow}
          onFocus={handleFocusWindow}
          activeWindowId={activeWindowId}
          osVersion={osVersion}
        >
          <WinampPlayer
            currentTrack={currentTrack}
            tracks={tracks}
            onTrackSelect={handleTrackSelect}
            onNextTrack={handleNextTrack}
            onPrevTrack={handlePrevTrack}
            togglePlaylistWindow={() => handleOpenWindow('playlist')}
            toggleEqWindow={() => handleOpenWindow('equalizer')}
            toggleVideoWindow={() => handleOpenWindow('video')}
            isPlaylistOpen={windows.playlist.isOpen && !windows.playlist.isMinimized}
            isEqOpen={windows.equalizer.isOpen && !windows.equalizer.isMinimized}
            isVideoOpen={windows.video.isOpen && !windows.video.isMinimized}
            playlistId={playlistId}
          />
        </WindowFrame>
      )}

      {/* WINDOW 2: WINAMP PLAYLIST EDITOR */}
      {windows.playlist.isOpen && (
        <WindowFrame
          windowState={windows.playlist}
          onClose={handleCloseWindow}
          onMinimize={handleMinimizeWindow}
          onMaximize={handleMaximizeWindow}
          onFocus={handleFocusWindow}
          activeWindowId={activeWindowId}
          osVersion={osVersion}
        >
          <WinampPlaylist
            tracks={tracks}
            currentTrack={currentTrack}
            onTrackSelect={handleTrackSelect}
            onAddTrack={handleAddTrack}
            onRemoveTrack={handleRemoveTrack}
            currentPlaylistId={playlistId}
            onSelectPlaylist={(pId, newTracks) => {
              setPlaylistId(pId);
              setTracks(newTracks);
              setCurrentTrackIndex(0);
            }}
          />
        </WindowFrame>
      )}

      {/* WINDOW 3: EQUALIZER */}
      {windows.equalizer.isOpen && (
        <WindowFrame
          windowState={windows.equalizer}
          onClose={handleCloseWindow}
          onMinimize={handleMinimizeWindow}
          onMaximize={handleMaximizeWindow}
          onFocus={handleFocusWindow}
          activeWindowId={activeWindowId}
          osVersion={osVersion}
        >
          <WinampEqualizer />
        </WindowFrame>
      )}

      {/* WINDOW 4: VIDEO SCREEN */}
      {windows.video.isOpen && (
        <WindowFrame
          windowState={windows.video}
          onClose={handleCloseWindow}
          onMinimize={handleMinimizeWindow}
          onMaximize={handleMaximizeWindow}
          onFocus={handleFocusWindow}
          activeWindowId={activeWindowId}
          osVersion={osVersion}
        >
          <WinampVideo currentTrack={currentTrack} />
        </WindowFrame>
      )}

      {/* WINDOW 5: MY COMPUTER */}
      {windows.mycomputer.isOpen && (
        <WindowFrame
          windowState={windows.mycomputer}
          onClose={handleCloseWindow}
          onMinimize={handleMinimizeWindow}
          onMaximize={handleMaximizeWindow}
          onFocus={handleFocusWindow}
          activeWindowId={activeWindowId}
          osVersion={osVersion}
        >
          <MyComputer onOpenWindow={handleOpenWindow} />
        </WindowFrame>
      )}

      {/* WINDOW 12: CAFE CANTEEN & BILL */}
      {windows.cafe_admin.isOpen && (
        <WindowFrame
          windowState={windows.cafe_admin}
          onClose={handleCloseWindow}
          onMinimize={handleMinimizeWindow}
          onMaximize={handleMaximizeWindow}
          onFocus={handleFocusWindow}
          activeWindowId={activeWindowId}
          osVersion={osVersion}
        >
          <CafeAdmin />
        </WindowFrame>
      )}

      {/* WINDOW 6: INTERNET EXPLORER */}
      {windows.ie.isOpen && (
        <WindowFrame
          windowState={windows.ie}
          onClose={handleCloseWindow}
          onMinimize={handleMinimizeWindow}
          onMaximize={handleMaximizeWindow}
          onFocus={handleFocusWindow}
          activeWindowId={activeWindowId}
          osVersion={osVersion}
        >
          <InternetExplorer />
        </WindowFrame>
      )}

      {/* WINDOW 7: MSN MESSENGER */}
      {windows.msn.isOpen && (
        <WindowFrame
          windowState={windows.msn}
          onClose={handleCloseWindow}
          onMinimize={handleMinimizeWindow}
          onMaximize={handleMaximizeWindow}
          onFocus={handleFocusWindow}
          activeWindowId={activeWindowId}
          osVersion={osVersion}
        >
          <MSNMessenger currentTrack={currentTrack} />
        </WindowFrame>
      )}

      {/* WINDOW 8: MINESWEEPER */}
      {windows.minesweeper.isOpen && (
        <WindowFrame
          windowState={windows.minesweeper}
          onClose={handleCloseWindow}
          onMinimize={handleMinimizeWindow}
          onMaximize={handleMaximizeWindow}
          onFocus={handleFocusWindow}
          activeWindowId={activeWindowId}
          osVersion={osVersion}
        >
          <Minesweeper />
        </WindowFrame>
      )}

      {/* WINDOW 9: PAINT XP */}
      {windows.paint.isOpen && (
        <WindowFrame
          windowState={windows.paint}
          onClose={handleCloseWindow}
          onMinimize={handleMinimizeWindow}
          onMaximize={handleMaximizeWindow}
          onFocus={handleFocusWindow}
          activeWindowId={activeWindowId}
          osVersion={osVersion}
        >
          <PaintApp />
        </WindowFrame>
      )}

      {/* WINDOW 10: NOTEPAD */}
      {windows.notepad.isOpen && (
        <WindowFrame
          windowState={windows.notepad}
          onClose={handleCloseWindow}
          onMinimize={handleMinimizeWindow}
          onMaximize={handleMaximizeWindow}
          onFocus={handleFocusWindow}
          activeWindowId={activeWindowId}
          osVersion={osVersion}
        >
          <NotepadApp />
        </WindowFrame>
      )}

      {/* WINDOW 11: COUNTER STRIKE 1.6 */}
      {windows.cs16.isOpen && (
        <WindowFrame
          windowState={windows.cs16}
          onClose={handleCloseWindow}
          onMinimize={handleMinimizeWindow}
          onMaximize={handleMaximizeWindow}
          onFocus={handleFocusWindow}
          activeWindowId={activeWindowId}
          osVersion={osVersion}
        >
          <CounterStrike />
        </WindowFrame>
      )}

      {/* WINDOW 13: CONTROL PANEL SETTINGS & THEMES */}
      {windows.settings.isOpen && (
        <WindowFrame
          windowState={windows.settings}
          onClose={handleCloseWindow}
          onMinimize={handleMinimizeWindow}
          onMaximize={handleMaximizeWindow}
          onFocus={handleFocusWindow}
          activeWindowId={activeWindowId}
          osVersion={osVersion}
        >
          <SettingsApp
            currentTheme={currentTheme}
            onSelectTheme={setCurrentTheme}
            currentWallpaper={wallpaper}
            onChangeWallpaper={setWallpaper}
            crtEnabled={crtEnabled}
            onToggleCRT={setCrtEnabled}
            soundEnabled={soundEnabled}
            onToggleSound={setSoundEnabled}
            showTicker={showTicker}
            onToggleTicker={setShowTicker}
            osVersion={osVersion}
            onChangeOSVersion={handleChangeOSVersion}
            soundScheme={soundScheme}
            onChangeSoundScheme={setSoundScheme}
            aeroGlassIntensity={aeroGlassIntensity}
            onChangeAeroGlassIntensity={setAeroGlassIntensity}
            taskbarStyle={taskbarStyle}
            onChangeTaskbarStyle={setTaskbarStyle}
            showGadgets={showGadgets}
            onToggleGadgets={setShowGadgets}
          />
        </WindowFrame>
      )}

      {/* WINDOW 14: LINKEDIN PROFILE */}
      {windows.linkedin.isOpen && (
        <WindowFrame
          windowState={windows.linkedin}
          onClose={handleCloseWindow}
          onMinimize={handleMinimizeWindow}
          onMaximize={handleMaximizeWindow}
          onFocus={handleFocusWindow}
          activeWindowId={activeWindowId}
          osVersion={osVersion}
        >
          <LinkedInApp />
        </WindowFrame>
      )}

      {/* Bottom Taskbar */}
      <Taskbar
        windows={Object.values(windows)}
        activeWindowId={activeWindowId}
        onOpenWindow={handleOpenWindow}
        onToggleMinimize={handleToggleMinimize}
        crtEnabled={crtEnabled}
        onToggleCRT={() => setCrtEnabled(!crtEnabled)}
        onRestartSystem={() => setIsBooted(false)}
        currentThemeId={currentTheme}
        showTicker={showTicker}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled(!soundEnabled)}
        osVersion={osVersion}
        onChangeOSVersion={handleChangeOSVersion}
        onMinimizeAll={handleMinimizeAll}
      />
    </div>
  );
}
