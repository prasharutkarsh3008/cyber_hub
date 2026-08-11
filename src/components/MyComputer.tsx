import React, { useState } from 'react';
import { WindowId } from '../types';
import { playClickSFX } from '../services/audioService';
import {
  HardDrive,
  Disc,
  Folder,
  FileText,
  FileCode,
  Music,
  Image,
  ArrowLeft,
  ArrowUp,
  RotateCw,
  Home,
  ChevronRight,
  Monitor,
  ExternalLink,
  Search,
} from 'lucide-react';

interface FileItem {
  name: string;
  type: 'folder' | 'exe' | 'txt' | 'media' | 'image' | 'link';
  size?: string;
  modified?: string;
  appId?: WindowId;
}

interface FolderContent {
  path: string;
  name: string;
  items: FileItem[];
}

interface MyComputerProps {
  onOpenWindow?: (id: WindowId) => void;
}

export const MyComputer: React.FC<MyComputerProps> = ({ onOpenWindow }) => {
  const [currentPath, setCurrentPath] = useState<string>('My Computer');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const driveData: Record<string, FolderContent> = {
    'C:\\': {
      path: 'C:\\',
      name: 'Local Disk (C:)',
      items: [
        { name: 'WINDOWS', type: 'folder', modified: '2004-05-12' },
        { name: 'Program Files', type: 'folder', modified: '2004-06-01' },
        { name: 'My Documents', type: 'folder', modified: '2004-08-10' },
        { name: 'boot.ini', type: 'txt', size: '1 KB', modified: '2004-01-01' },
        { name: 'System.log', type: 'txt', size: '14 KB', modified: '2004-08-11' },
      ],
    },
    'C:\\WINDOWS': {
      path: 'C:\\WINDOWS',
      name: 'WINDOWS',
      items: [
        { name: 'System32', type: 'folder', modified: '2004-05-12' },
        { name: 'Fonts', type: 'folder', modified: '2004-05-12' },
        { name: 'Media', type: 'folder', modified: '2004-05-12' },
        { name: 'notepad.exe', type: 'exe', size: '180 KB', appId: 'notepad' },
        { name: 'win.ini', type: 'txt', size: '2 KB' },
        { name: 'system.ini', type: 'txt', size: '3 KB' },
      ],
    },
    'C:\\Program Files': {
      path: 'C:\\Program Files',
      name: 'Program Files',
      items: [
        { name: 'Winamp 2.9', type: 'folder', modified: '2004-07-15' },
        { name: 'MSN Messenger', type: 'folder', modified: '2004-06-20' },
        { name: 'Counter-Strike 1.6', type: 'folder', modified: '2004-08-01' },
        { name: 'Internet Explorer', type: 'folder', modified: '2004-04-10' },
        { name: 'Paint XP', type: 'folder', modified: '2004-04-10' },
        { name: 'Minesweeper', type: 'folder', modified: '2004-04-10' },
      ],
    },
    'C:\\Program Files\\Winamp 2.9': {
      path: 'C:\\Program Files\\Winamp 2.9',
      name: 'Winamp 2.9',
      items: [
        { name: 'winamp.exe', type: 'exe', size: '2.4 MB', appId: 'winamp' },
        { name: 'playlist.exe', type: 'exe', size: '1.2 MB', appId: 'playlist' },
        { name: 'readme.txt', type: 'txt', size: '12 KB', appId: 'notepad' },
      ],
    },
    'C:\\Program Files\\Counter-Strike 1.6': {
      path: 'C:\\Program Files\\Counter-Strike 1.6',
      name: 'Counter-Strike 1.6',
      items: [
        { name: 'hl.exe', type: 'exe', size: '14.2 MB', appId: 'cs16' },
        { name: 'cstrike.exe', type: 'exe', size: '8.5 MB', appId: 'cs16' },
        { name: 'server_rules.txt', type: 'txt', size: '4 KB', appId: 'notepad' },
      ],
    },
    'C:\\My Documents': {
      path: 'C:\\My Documents',
      name: 'My Documents',
      items: [
        { name: 'Cafe_Rules.txt', type: 'txt', size: '3 KB', appId: 'notepad' },
        { name: 'CyberCafe_Tariffs.txt', type: 'txt', size: '5 KB', appId: 'notepad' },
        { name: 'MyArtwork.bmp', type: 'image', size: '450 KB', appId: 'paint' },
      ],
    },
    'D:\\': {
      path: 'D:\\',
      name: 'Cyber Cafe Shared (D:)',
      items: [
        { name: 'Music', type: 'folder', modified: '2004-08-11' },
        { name: 'Games', type: 'folder', modified: '2004-08-10' },
        { name: 'Wallpapers', type: 'folder', modified: '2004-07-22' },
        { name: 'Downloads', type: 'folder', modified: '2004-08-09' },
      ],
    },
    'D:\\Music': {
      path: 'D:\\Music',
      name: 'Music',
      items: [
        { name: 'Y_Que_Fue - Don_Miguelo.mp3', type: 'media', size: '4.2 MB', appId: 'winamp' },
        { name: 'Trendsetter - Connor_Price.mp3', type: 'media', size: '3.8 MB', appId: 'winamp' },
        { name: 'Blinding_Lights - Weeknd.mp3', type: 'media', size: '4.5 MB', appId: 'winamp' },
        { name: 'Starboy - Weeknd.mp3', type: 'media', size: '5.1 MB', appId: 'winamp' },
      ],
    },
    'D:\\Games': {
      path: 'D:\\Games',
      name: 'Games',
      items: [
        { name: 'CounterStrike_1.6.lnk', type: 'exe', size: '1 KB', appId: 'cs16' },
        { name: 'Minesweeper.lnk', type: 'exe', size: '1 KB', appId: 'minesweeper' },
      ],
    },
    'D:\\Wallpapers': {
      path: 'D:\\Wallpapers',
      name: 'Wallpapers',
      items: [
        { name: 'Windows_Bliss.bmp', type: 'image', size: '1.2 MB', appId: 'paint' },
        { name: 'Cyber_Neon.bmp', type: 'image', size: '2.1 MB', appId: 'paint' },
      ],
    },
    'D:\\Downloads': {
      path: 'D:\\Downloads',
      name: 'Downloads',
      items: [
        { name: 'Winamp291_setup.exe', type: 'exe', size: '3.1 MB', appId: 'winamp' },
        { name: 'MSN_Messenger_Setup.exe', type: 'exe', size: '4.5 MB', appId: 'msn' },
      ],
    },
    'E:\\': {
      path: 'E:\\',
      name: 'CD Drive (E:) Winamp Disc',
      items: [
        { name: 'Winamp_Player_29.exe', type: 'exe', size: '3.2 MB', appId: 'winamp' },
        { name: 'Canteen_Bill_Calculator.exe', type: 'exe', size: '1.1 MB', appId: 'cafe_admin' },
        { name: 'Readme.txt', type: 'txt', size: '2 KB', appId: 'notepad' },
        { name: 'autorun.inf', type: 'txt', size: '1 KB' },
      ],
    },
  };

  const handleNavigate = (path: string) => {
    playClickSFX();
    setCurrentPath(path);
  };

  const handleGoUp = () => {
    playClickSFX();
    if (currentPath === 'My Computer') return;

    if (currentPath.endsWith(':\\')) {
      setCurrentPath('My Computer');
      return;
    }

    const lastSlash = currentPath.lastIndexOf('\\');
    if (lastSlash !== -1) {
      const parent = currentPath.substring(0, lastSlash);
      setCurrentPath(parent.length === 2 && parent.endsWith(':') ? parent + '\\' : parent);
    } else {
      setCurrentPath('My Computer');
    }
  };

  const handleItemClick = (item: FileItem) => {
    playClickSFX();
    if (item.type === 'folder') {
      const newPath = currentPath.endsWith('\\')
        ? `${currentPath}${item.name}`
        : `${currentPath}\\${item.name}`;
      if (driveData[newPath]) {
        setCurrentPath(newPath);
      } else {
        // Fallback placeholder if subfolder not strictly defined
        driveData[newPath] = {
          path: newPath,
          name: item.name,
          items: [
            { name: 'sample_file.txt', type: 'txt', size: '1 KB', appId: 'notepad' },
          ],
        };
        setCurrentPath(newPath);
      }
    } else if (item.appId && onOpenWindow) {
      onOpenWindow(item.appId);
    }
  };

  const renderIcon = (type: FileItem['type']) => {
    switch (type) {
      case 'folder':
        return <Folder className="w-8 h-8 text-yellow-400 fill-yellow-500/20" />;
      case 'exe':
        return <FileCode className="w-8 h-8 text-blue-400" />;
      case 'media':
        return <Music className="w-8 h-8 text-emerald-400" />;
      case 'image':
        return <Image className="w-8 h-8 text-purple-400" />;
      default:
        return <FileText className="w-8 h-8 text-slate-300" />;
    }
  };

  const currentFolder = driveData[currentPath];
  const itemsToDisplay = currentFolder
    ? currentFolder.items.filter((i) =>
        i.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  return (
    <div className="flex-1 bg-slate-900 text-slate-100 font-sans flex flex-col select-none h-full overflow-hidden">
      {/* Top Navigation & Address Toolbar */}
      <div className="bg-slate-800 border-b border-slate-700 p-2 flex flex-col gap-2 shrink-0">
        <div className="flex items-center gap-2">
          <button
            onClick={handleGoUp}
            disabled={currentPath === 'My Computer'}
            className="p-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-40 rounded text-white flex items-center gap-1 text-xs transition touch-manipulation"
            title="Up One Folder"
          >
            <ArrowUp className="w-4 h-4" />
            <span className="hidden sm:inline">Up</span>
          </button>

          <button
            onClick={() => handleNavigate('My Computer')}
            className="p-1.5 bg-slate-700 hover:bg-slate-600 rounded text-white flex items-center gap-1 text-xs transition touch-manipulation"
            title="My Computer Root"
          >
            <Home className="w-4 h-4 text-blue-400" />
            <span className="hidden sm:inline">Root</span>
          </button>

          <button
            onClick={() => playClickSFX()}
            className="p-1.5 bg-slate-700 hover:bg-slate-600 rounded text-white flex items-center gap-1 text-xs transition touch-manipulation"
            title="Refresh"
          >
            <RotateCw className="w-4 h-4" />
          </button>

          {/* Address Bar */}
          <div className="flex-1 flex items-center bg-black/60 border border-slate-600 rounded px-2 py-1 text-xs font-mono text-emerald-400">
            <Monitor className="w-3.5 h-3.5 text-blue-400 shrink-0 mr-1.5" />
            <span className="truncate">{currentPath}</span>
          </div>

          {/* Search Box */}
          <div className="relative w-28 sm:w-36 shrink-0">
            <Search className="w-3.5 h-3.5 absolute left-2 top-2 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-black/50 border border-slate-600 rounded pl-7 pr-2 py-1 text-xs text-white focus:outline-none focus:border-blue-400"
            />
          </div>
        </div>
      </div>

      {/* Main Split Layout: Sidebar + Files Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Windows Sidebar */}
        <div className="w-44 bg-slate-950/80 border-r border-slate-800 p-3 hidden md:flex flex-col gap-4 text-xs font-sans shrink-0">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-2">
              System Drives
            </div>
            <div className="space-y-1">
              <button
                onClick={() => handleNavigate('C:\\')}
                className={`w-full text-left px-2 py-1.5 rounded flex items-center gap-2 transition ${
                  currentPath.startsWith('C:')
                    ? 'bg-blue-600 text-white font-bold'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <HardDrive className="w-4 h-4 text-blue-400" />
                <span>Local Disk (C:)</span>
              </button>

              <button
                onClick={() => handleNavigate('D:\\')}
                className={`w-full text-left px-2 py-1.5 rounded flex items-center gap-2 transition ${
                  currentPath.startsWith('D:')
                    ? 'bg-blue-600 text-white font-bold'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <HardDrive className="w-4 h-4 text-emerald-400" />
                <span>Shared (D:)</span>
              </button>

              <button
                onClick={() => handleNavigate('E:\\')}
                className={`w-full text-left px-2 py-1.5 rounded flex items-center gap-2 transition ${
                  currentPath.startsWith('E:')
                    ? 'bg-blue-600 text-white font-bold'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Disc className="w-4 h-4 text-purple-400" />
                <span>CD Drive (E:)</span>
              </button>
            </div>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-2">
              Quick Apps
            </div>
            <div className="space-y-1">
              <button
                onClick={() => onOpenWindow && onOpenWindow('winamp')}
                className="w-full text-left px-2 py-1 text-slate-300 hover:bg-slate-800 rounded flex items-center gap-2"
              >
                <span>💿</span> Winamp Media
              </button>
              <button
                onClick={() => onOpenWindow && onOpenWindow('cafe_admin')}
                className="w-full text-left px-2 py-1 text-slate-300 hover:bg-slate-800 rounded flex items-center gap-2"
              >
                <span>☕</span> Canteen & Bill
              </button>
              <button
                onClick={() => onOpenWindow && onOpenWindow('cs16')}
                className="w-full text-left px-2 py-1 text-slate-300 hover:bg-slate-800 rounded flex items-center gap-2"
              >
                <span>🎯</span> Counter-Strike
              </button>
            </div>
          </div>
        </div>

        {/* Right Content Area */}
        <div className="flex-1 bg-slate-900/90 p-4 overflow-y-auto">
          {currentPath === 'My Computer' ? (
            /* Drives Overview */
            <div className="space-y-6">
              <div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-800 pb-1">
                  Hard Disk Drives
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {/* Drive C: */}
                  <div
                    onClick={() => handleNavigate('C:\\')}
                    className="p-3 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 rounded-lg cursor-pointer transition flex items-center gap-3 group active:scale-95"
                  >
                    <HardDrive className="w-10 h-10 text-blue-400 group-hover:scale-110 transition shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-sm text-white group-hover:text-blue-300">
                        Local Disk (C:)
                      </div>
                      <div className="w-full bg-slate-950 rounded-full h-2 my-1 overflow-hidden border border-slate-700">
                        <div className="bg-blue-500 h-full w-[48%]"></div>
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        42.0 GB free of 80.0 GB
                      </div>
                    </div>
                  </div>

                  {/* Drive D: */}
                  <div
                    onClick={() => handleNavigate('D:\\')}
                    className="p-3 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 rounded-lg cursor-pointer transition flex items-center gap-3 group active:scale-95"
                  >
                    <HardDrive className="w-10 h-10 text-emerald-400 group-hover:scale-110 transition shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-sm text-white group-hover:text-emerald-300">
                        Cyber Cafe Shared (D:)
                      </div>
                      <div className="w-full bg-slate-950 rounded-full h-2 my-1 overflow-hidden border border-slate-700">
                        <div className="bg-emerald-500 h-full w-[60%]"></div>
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        120 GB free of 200 GB
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-800 pb-1">
                  Devices with Removable Storage
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {/* Drive E: */}
                  <div
                    onClick={() => handleNavigate('E:\\')}
                    className="p-3 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 rounded-lg cursor-pointer transition flex items-center gap-3 group active:scale-95"
                  >
                    <Disc className="w-10 h-10 text-purple-400 group-hover:scale-110 transition shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-sm text-white group-hover:text-purple-300">
                        CD Drive (E:) Winamp
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono mt-1">
                        Compact Disc (650 MB)
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* File & Folder Items Grid */
            <div>
              {itemsToDisplay.length === 0 ? (
                <div className="text-center py-12 text-slate-500 text-sm">
                  This folder is empty.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {itemsToDisplay.map((item, idx) => (
                    <div
                      key={idx}
                      onDoubleClick={() => handleItemClick(item)}
                      onClick={() => handleItemClick(item)}
                      className="p-2.5 bg-slate-800/50 hover:bg-slate-700/80 border border-slate-700/60 rounded-lg cursor-pointer flex flex-col items-center text-center transition group active:scale-95 touch-manipulation"
                    >
                      <div className="mb-2 group-hover:scale-110 transition">
                        {renderIcon(item.type)}
                      </div>
                      <span className="text-xs text-slate-200 font-medium group-hover:text-white line-clamp-2 break-all">
                        {item.name}
                      </span>
                      {item.size && (
                        <span className="text-[10px] text-slate-400 font-mono mt-1">
                          {item.size}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div className="bg-slate-800 border-t border-slate-700 px-3 py-1 flex items-center justify-between text-[11px] text-slate-400 font-mono shrink-0">
        <div>
          {currentPath === 'My Computer'
            ? '3 System Drive(s) Available'
            : `${itemsToDisplay.length} object(s)`}
        </div>
        <div className="text-emerald-400">PC-04 Storage Manager</div>
      </div>
    </div>
  );
};
