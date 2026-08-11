import React from 'react';
import { Track } from '../types';
import { Tv, ExternalLink } from 'lucide-react';

interface WinampVideoProps {
  currentTrack: Track;
}

export const WinampVideo: React.FC<WinampVideoProps> = ({ currentTrack }) => {
  return (
    <div className="bg-[#12151d] p-3 text-slate-100 font-mono text-xs flex flex-col justify-between select-none h-[280px] w-[380px]">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
        <div className="flex items-center gap-2 text-purple-400 font-bold text-xs">
          <Tv className="w-4 h-4" />
          <span>WINAMP VIDEO / VISUALIZER SCREEN</span>
        </div>
        <a
          href={`https://www.youtube.com/watch?v=${currentTrack.youtubeId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] text-purple-300 hover:text-white flex items-center gap-1"
        >
          <span>Watch on YT</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Embedded Video Display */}
      <div className="flex-1 bg-black rounded border border-slate-800 overflow-hidden relative flex items-center justify-center">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${currentTrack.youtubeId}?autoplay=1&mute=0&controls=1&modestbranding=1`}
          title={currentTrack.title}
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      <div className="text-[10px] text-slate-400 mt-2 truncate text-center">
        Playing: <strong className="text-emerald-400">{currentTrack.title}</strong> — {currentTrack.artist}
      </div>
    </div>
  );
};
