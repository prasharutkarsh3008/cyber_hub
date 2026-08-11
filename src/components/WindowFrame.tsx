import React, { useState, useRef, useEffect } from 'react';
import { WindowId, WindowState, OSVersion } from '../types';

interface WindowFrameProps {
  windowState: WindowState;
  onClose: (id: WindowId) => void;
  onMinimize: (id: WindowId) => void;
  onMaximize: (id: WindowId) => void;
  onFocus: (id: WindowId) => void;
  children: React.ReactNode;
  activeWindowId: WindowId | null;
  osVersion?: OSVersion;
}

export const WindowFrame: React.FC<WindowFrameProps> = ({
  windowState,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  children,
  activeWindowId,
  osVersion = 'xp',
}) => {
  const { id, title, icon, isMinimized, isMaximized, position, size, zIndex } = windowState;
  
  const [pos, setPos] = useState(position);
  const [windowSize, setWindowSize] = useState(size);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; posX: number; posY: number }>({
    startX: 0,
    startY: 0,
    posX: position.x,
    posY: position.y,
  });

  const isActive = activeWindowId === id;
  const isWin7 = osVersion === 'win7';

  useEffect(() => {
    const isMobile = window.innerWidth < 640;
    if (isMobile) {
      const maxX = Math.max(0, window.innerWidth - (size.width > window.innerWidth ? window.innerWidth - 16 : size.width));
      setPos({
        x: Math.min(position.x, maxX),
        y: Math.min(position.y, Math.max(10, window.innerHeight - 300)),
      });
    } else {
      setPos(position);
    }
  }, [position]);

  useEffect(() => {
    setWindowSize(size);
  }, [size]);

  if (isMinimized) return null;

  const handleStartDrag = (clientX: number, clientY: number, target: HTMLElement) => {
    onFocus(id);
    if (isMaximized) return;

    if (target.closest('.window-drag-handle')) {
      setIsDragging(true);
      dragRef.current = {
        startX: clientX,
        startY: clientY,
        posX: pos.x,
        posY: pos.y,
      };
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    handleStartDrag(e.clientX, e.clientY, e.target as HTMLElement);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      handleStartDrag(touch.clientX, touch.clientY, e.target as HTMLElement);
    }
  };

  useEffect(() => {
    const handleMove = (clientX: number, clientY: number) => {
      if (!isDragging) return;
      const dx = clientX - dragRef.current.startX;
      const dy = clientY - dragRef.current.startY;

      const newX = Math.max(0, Math.min(window.innerWidth - 60, dragRef.current.posX + dx));
      const newY = Math.max(0, Math.min(window.innerHeight - 60, dragRef.current.posY + dy));

      setPos({ x: newX, y: newY });
    };

    const handleMouseMove = (e: MouseEvent) => {
      handleMove(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        handleMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handleEnd = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleEnd);
      window.addEventListener('touchmove', handleTouchMove, { passive: true });
      window.addEventListener('touchend', handleEnd);
      window.addEventListener('touchcancel', handleEnd);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleEnd);
      window.removeEventListener('touchcancel', handleEnd);
    };
  }, [isDragging]);

  const isMobileScreen = typeof window !== 'undefined' && window.innerWidth < 640;
  const effectiveWidth = isMobileScreen ? Math.min(windowSize.width, window.innerWidth - 12) : windowSize.width;

  const frameStyle: React.CSSProperties = isMaximized
    ? {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: 'calc(100vh - 44px)',
        zIndex,
      }
    : {
        position: 'absolute',
        left: isMobileScreen ? `${Math.max(6, Math.min(pos.x, window.innerWidth - effectiveWidth - 6))}px` : `${pos.x}px`,
        top: isMobileScreen ? `${Math.max(6, Math.min(pos.y, window.innerHeight - 150))}px` : `${pos.y}px`,
        width: isMobileScreen ? `${effectiveWidth}px` : `${windowSize.width}px`,
        maxWidth: 'calc(100vw - 12px)',
        maxHeight: 'calc(100vh - 50px)',
        height: `${windowSize.height}px`,
        zIndex,
      };

  return (
    <div
      style={frameStyle}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
      className={`flex flex-col overflow-hidden transition-all duration-200 ${
        isWin7
          ? `bg-slate-900/40 backdrop-blur-xl border border-white/40 rounded-t-xl rounded-b-lg shadow-[0_20px_50px_rgba(0,0,0,0.7)] ${
              isActive ? 'ring-1 ring-sky-300/80 shadow-[0_0_25px_rgba(56,189,248,0.4)]' : 'opacity-95 border-white/20'
            }`
          : `bg-black/70 backdrop-blur-2xl border border-white/20 rounded-xl shadow-[0_30px_60px_rgba(0,0,0,0.8)] ${
              isActive ? 'ring-1 ring-blue-400/50 shadow-blue-500/20' : 'opacity-95'
            }`
      }`}
    >
      {/* Titlebar */}
      <div
        className={`window-drag-handle h-9 sm:h-8 px-3 flex items-center justify-between cursor-move select-none border-b ${
          isWin7
            ? isActive
              ? 'bg-gradient-to-r from-sky-500/30 via-slate-800/60 to-sky-600/30 border-white/30 text-white'
              : 'bg-slate-900/50 border-white/10 text-slate-300'
            : isActive
            ? 'bg-gradient-to-r from-blue-700/80 to-blue-900/80 border-white/10 text-white'
            : 'bg-gradient-to-r from-slate-800/80 to-slate-900/80 border-white/10 text-slate-300'
        }`}
      >
        <div className="flex items-center gap-2 overflow-hidden pr-2">
          <span className="text-sm">{icon}</span>
          <span className={`text-[11px] font-bold tracking-wider uppercase truncate ${
            isWin7 ? 'drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] text-slate-100 font-sans' : ''
          }`}>
            {title}
          </span>
        </div>

        {/* Windows Controls */}
        <div className="flex items-center gap-1 shrink-0">
          {isWin7 ? (
            <>
              {/* Windows 7 Aero Glossy Control Buttons */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onMinimize(id);
                }}
                className="w-7 h-5 bg-white/10 hover:bg-white/25 active:bg-white/40 border border-white/20 rounded-b flex items-center justify-center text-white text-xs transition shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)] touch-manipulation"
                title="Minimize"
              >
                _
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onMaximize(id);
                }}
                className="w-7 h-5 bg-white/10 hover:bg-white/25 active:bg-white/40 border border-white/20 rounded-b flex items-center justify-center text-white text-xs transition shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)] touch-manipulation"
                title={isMaximized ? "Restore" : "Maximize"}
              >
                {isMaximized ? '❐' : '□'}
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onClose(id);
                }}
                className="w-11 h-5 bg-gradient-to-b from-red-400/90 via-red-500/90 to-red-700/90 hover:from-red-400 hover:to-red-600 active:from-red-600 border border-red-300/40 rounded-b flex items-center justify-center text-white font-bold text-xs shadow-[0_0_10px_rgba(239,68,68,0.5),inset_0_1px_1px_rgba(255,255,255,0.8)] transition touch-manipulation"
                title="Close"
              >
                ✕
              </button>
            </>
          ) : (
            <>
              {/* Windows XP Standard Control Buttons */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onMinimize(id);
                }}
                className="w-6 h-6 sm:w-5 sm:h-5 bg-white/10 hover:bg-white/20 active:bg-white/30 flex items-center justify-center text-white text-xs rounded transition touch-manipulation"
                title="Minimize"
              >
                _
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onMaximize(id);
                }}
                className="w-6 h-6 sm:w-5 sm:h-5 bg-white/10 hover:bg-white/20 active:bg-white/30 flex items-center justify-center text-white text-xs rounded transition touch-manipulation"
                title={isMaximized ? "Restore" : "Maximize"}
              >
                {isMaximized ? '❐' : '□'}
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onClose(id);
                }}
                className="w-6 h-6 sm:w-5 sm:h-5 bg-red-500/70 hover:bg-red-500 active:bg-red-600 flex items-center justify-center text-white text-xs rounded transition touch-manipulation"
                title="Close"
              >
                ✕
              </button>
            </>
          )}
        </div>
      </div>

      {/* Window Body */}
      <div className="flex-1 overflow-auto bg-black/50 text-slate-100 flex flex-col relative">
        {children}
      </div>
    </div>
  );
};
