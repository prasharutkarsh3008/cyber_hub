import React, { useState, useEffect, useRef } from 'react';
import { Track } from '../types';
import { playClickSFX } from '../services/audioService';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Disc,
} from 'lucide-react';

declare global {
  interface Window {
    onYouTubeIframeAPIReady?: () => void;
    YT?: {
      Player: new (
        elementId: string | HTMLElement,
        config: {
          height: string | number;
          width: string | number;
          videoId?: string;
          playerVars?: Record<string, unknown>;
          events?: {
            onReady?: (event: { target: YTPlayerInstance }) => void;
            onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
            onError?: (event: unknown) => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState: {
        PLAYING: number;
        PAUSED: number;
        ENDED: number;
        CUED: number;
      };
    };
  }
}

export interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  nextVideo: () => void;
  previousVideo: () => void;
  loadVideoById: (id: string | { videoId: string }) => void;
  cueVideoById: (id: string) => void;
  setVolume: (volume: number) => void;
  getVolume: () => number;
  getCurrentTime: () => number;
  getDuration: () => number;
  getVideoData: () => { title?: string; author?: string; video_id?: string };
  setShuffle: (shuffle: boolean) => void;
}

interface WinampPlayerProps {
  currentTrack: Track;
  tracks: Track[];
  onTrackSelect: (track: Track) => void;
  onNextTrack: () => void;
  onPrevTrack: () => void;
  togglePlaylistWindow?: () => void;
  toggleEqWindow?: () => void;
  toggleVideoWindow?: () => void;
  isEqOpen?: boolean;
  isPlaylistOpen?: boolean;
  isVideoOpen?: boolean;
  playlistId?: string;
}

export const WinampPlayer: React.FC<WinampPlayerProps> = ({
  currentTrack,
  tracks,
  onTrackSelect,
  onNextTrack,
  onPrevTrack,
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(80);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(currentTrack.duration || 240);
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const [isRepeat, setIsRepeat] = useState<boolean>(true);
  const [isCrossfade, setIsCrossfade] = useState<boolean>(true);
  const [isMixing, setIsMixing] = useState<boolean>(false);
  const [kbps, setKbps] = useState<number>(128);
  const [timeDisplayMode, setTimeDisplayMode] = useState<'elapsed' | 'remaining'>('elapsed');

  // Dual Decks for seamless 12s crossfading
  const activeDeckRef = useRef<0 | 1>(0);
  const playerARef = useRef<YTPlayerInstance | null>(null);
  const playerBRef = useRef<YTPlayerInstance | null>(null);
  const [ytReadyA, setYtReadyA] = useState(false);
  const [ytReadyB, setYtReadyB] = useState(false);

  // Refs for callbacks
  const isShuffleRef = useRef(isShuffle);
  isShuffleRef.current = isShuffle;

  const isCrossfadeRef = useRef(isCrossfade);
  isCrossfadeRef.current = isCrossfade;

  const volumeRef = useRef(volume);
  volumeRef.current = volume;

  const isMutedRef = useRef(isMuted);
  isMutedRef.current = isMuted;

  const tracksRef = useRef(tracks);
  tracksRef.current = tracks;

  const currentTrackRef = useRef(currentTrack);
  currentTrackRef.current = currentTrack;

  const onNextTrackRef = useRef(onNextTrack);
  onNextTrackRef.current = onNextTrack;

  const onPrevTrackRef = useRef(onPrevTrack);
  onPrevTrackRef.current = onPrevTrack;

  const onTrackSelectRef = useRef(onTrackSelect);
  onTrackSelectRef.current = onTrackSelect;

  const crossfadeActiveRef = useRef(false);
  const crossfadeTargetTrackRef = useRef<Track | null>(null);
  const skipDeckSyncRef = useRef<boolean>(false);
  const fadeIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const getActivePlayer = () => (activeDeckRef.current === 0 ? playerARef.current : playerBRef.current);
  const getInactivePlayer = () => (activeDeckRef.current === 0 ? playerBRef.current : playerARef.current);

  const triggerTrackTransition = (targetTrack: Track, fadeDurationMs = 2500) => {
    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }

    const activeP = getActivePlayer();
    const inactiveP = getInactivePlayer();

    if (!isCrossfadeRef.current || !activeP || !inactiveP) {
      crossfadeActiveRef.current = false;
      setIsMixing(false);
      onTrackSelectRef.current(targetTrack);
      return;
    }

    crossfadeActiveRef.current = true;
    setIsMixing(true);

    const effectiveVol = isMutedRef.current ? 0 : volumeRef.current;

    try {
      if (typeof inactiveP.setVolume === 'function') {
        inactiveP.setVolume(0);
      }
      if (typeof inactiveP.loadVideoById === 'function') {
        inactiveP.loadVideoById(targetTrack.youtubeId);
      }
      if (typeof inactiveP.playVideo === 'function') {
        inactiveP.playVideo();
      }
    } catch (e) {
      console.warn('Crossfade prep error:', e);
    }

    const startTime = Date.now();

    fadeIntervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(1, elapsed / fadeDurationMs);

      const activeVol = Math.round(effectiveVol * (1 - progress));
      const inactiveVol = Math.round(effectiveVol * progress);

      try {
        if (activeP && typeof activeP.setVolume === 'function') {
          activeP.setVolume(activeVol);
        }
        if (inactiveP && typeof inactiveP.setVolume === 'function') {
          inactiveP.setVolume(inactiveVol);
        }
      } catch (e) {}

      if (progress >= 1) {
        if (fadeIntervalRef.current) {
          clearInterval(fadeIntervalRef.current);
          fadeIntervalRef.current = null;
        }

        try {
          if (activeP && typeof activeP.stopVideo === 'function') {
            activeP.stopVideo();
          }
          if (inactiveP && typeof inactiveP.setVolume === 'function') {
            inactiveP.setVolume(effectiveVol);
          }
        } catch (e) {}

        activeDeckRef.current = activeDeckRef.current === 0 ? 1 : 0;
        skipDeckSyncRef.current = true;
        crossfadeActiveRef.current = false;
        setIsMixing(false);

        onTrackSelectRef.current(targetTrack);
      }
    }, 40);
  };

  const getNextTrackObj = (): Track => {
    const trks = tracksRef.current;
    const curTrack = currentTrackRef.current;
    if (trks.length <= 1) return curTrack;

    if (isShuffleRef.current) {
      const curIdx = trks.findIndex((t) => t.id === curTrack.id);
      let randomIdx = Math.floor(Math.random() * trks.length);
      if (randomIdx === curIdx && trks.length > 1) {
        randomIdx = (curIdx + 1) % trks.length;
      }
      return trks[randomIdx];
    } else {
      const curIdx = trks.findIndex((t) => t.id === curTrack.id);
      const nextIdx = (curIdx + 1) % trks.length;
      return trks[nextIdx];
    }
  };

  const getPrevTrackObj = (): Track => {
    const trks = tracksRef.current;
    const curTrack = currentTrackRef.current;
    if (trks.length <= 1) return curTrack;

    if (isShuffleRef.current) {
      const curIdx = trks.findIndex((t) => t.id === curTrack.id);
      let randomIdx = Math.floor(Math.random() * trks.length);
      if (randomIdx === curIdx && trks.length > 1) {
        randomIdx = (curIdx - 1 + trks.length) % trks.length;
      }
      return trks[randomIdx];
    } else {
      const curIdx = trks.findIndex((t) => t.id === curTrack.id);
      const prevIdx = (curIdx - 1 + trks.length) % trks.length;
      return trks[prevIdx];
    }
  };

  const handleNextWithShuffle = () => {
    const nextTrk = getNextTrackObj();
    if (isCrossfadeRef.current && isPlaying) {
      triggerTrackTransition(nextTrk, 2500);
    } else {
      crossfadeActiveRef.current = false;
      setIsMixing(false);
      onTrackSelectRef.current(nextTrk);
    }
  };

  const handlePrevWithShuffle = () => {
    const prevTrk = getPrevTrackObj();
    if (isCrossfadeRef.current && isPlaying) {
      triggerTrackTransition(prevTrk, 2500);
    } else {
      crossfadeActiveRef.current = false;
      setIsMixing(false);
      onTrackSelectRef.current(prevTrk);
    }
  };

  // Initialize YouTube Dual Players
  useEffect(() => {
    const initYT = () => {
      if (window.YT && window.YT.Player) {
        createPlayers();
      } else {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag?.parentNode?.insertBefore(tag, firstScriptTag);

        window.onYouTubeIframeAPIReady = () => {
          createPlayers();
        };
      }
    };

    const createPlayers = () => {
      if (!window.YT) return;
      try {
        // Player Deck A
        playerARef.current = new window.YT.Player('yt-player-deck-a', {
          height: '100%',
          width: '100%',
          videoId: currentTrack.youtubeId,
          playerVars: { autoplay: 0, controls: 0, modestbranding: 1, rel: 0, enablejsapi: 1 },
          events: {
            onReady: (event) => {
              setYtReadyA(true);
              if (event.target && typeof event.target.setVolume === 'function') {
                event.target.setVolume(volumeRef.current);
              }
            },
            onStateChange: (event) => {
              if (activeDeckRef.current === 0) {
                if (event.data === window.YT?.PlayerState.PLAYING) {
                  setIsPlaying(true);
                  if (event.target && typeof event.target.getDuration === 'function') {
                    const d = event.target.getDuration();
                    if (d > 0) setDuration(d);
                  }
                } else if (event.data === window.YT?.PlayerState.PAUSED) {
                  setIsPlaying(false);
                } else if (event.data === window.YT?.PlayerState.ENDED) {
                  if (!crossfadeActiveRef.current) {
                    setIsPlaying(false);
                    handleNextWithShuffle();
                  }
                }
              }
            },
          },
        });

        // Player Deck B
        playerBRef.current = new window.YT.Player('yt-player-deck-b', {
          height: '100%',
          width: '100%',
          videoId: '',
          playerVars: { autoplay: 0, controls: 0, modestbranding: 1, rel: 0, enablejsapi: 1 },
          events: {
            onReady: (event) => {
              setYtReadyB(true);
              if (event.target && typeof event.target.setVolume === 'function') {
                event.target.setVolume(0);
              }
            },
            onStateChange: (event) => {
              if (activeDeckRef.current === 1) {
                if (event.data === window.YT?.PlayerState.PLAYING) {
                  setIsPlaying(true);
                  if (event.target && typeof event.target.getDuration === 'function') {
                    const d = event.target.getDuration();
                    if (d > 0) setDuration(d);
                  }
                } else if (event.data === window.YT?.PlayerState.PAUSED) {
                  setIsPlaying(false);
                } else if (event.data === window.YT?.PlayerState.ENDED) {
                  if (!crossfadeActiveRef.current) {
                    setIsPlaying(false);
                    handleNextWithShuffle();
                  }
                }
              }
            },
          },
        });
      } catch (e) {
        console.warn('YT Dual Player init error:', e);
      }
    };

    initYT();
  }, []);

  // Sync current track selection to active deck
  useEffect(() => {
    if (skipDeckSyncRef.current) {
      skipDeckSyncRef.current = false;
      return;
    }

    const activeP = getActivePlayer();
    if (activeP && (ytReadyA || ytReadyB)) {
      try {
        if (isCrossfadeRef.current && isPlaying && !crossfadeActiveRef.current) {
          triggerTrackTransition(currentTrack, 2500);
        } else if (!crossfadeActiveRef.current) {
          if (isPlaying && typeof activeP.loadVideoById === 'function') {
            activeP.loadVideoById(currentTrack.youtubeId);
          } else if (typeof activeP.cueVideoById === 'function') {
            activeP.cueVideoById(currentTrack.youtubeId);
          }
        }
        setKbps(currentTrack.kbps || 128);
      } catch (e) {
        console.warn('Load track error:', e);
      }
    }
  }, [currentTrack.id, currentTrack.youtubeId]);

  // Main playback timer and end-of-track crossfade trigger
  useEffect(() => {
    const interval = setInterval(() => {
      const activeP = getActivePlayer();

      if (activeP && isPlaying) {
        try {
          const t = typeof activeP.getCurrentTime === 'function' ? activeP.getCurrentTime() : -1;
          const d = typeof activeP.getDuration === 'function' ? activeP.getDuration() : -1;

          if (t >= 0) setCurrentTime(t);
          if (d > 0) setDuration(d);

          const remaining = d - t;
          const effectiveVolume = isMutedRef.current ? 0 : volumeRef.current;

          // Auto-crossfade when song enters final 6 seconds
          if (isCrossfadeRef.current && d > 12 && remaining <= 6 && remaining > 0 && !crossfadeActiveRef.current) {
            triggerTrackTransition(getNextTrackObj(), 5500);
          } else if (!crossfadeActiveRef.current) {
            if (typeof activeP.setVolume === 'function') {
              activeP.setVolume(effectiveVolume);
            }
          }
        } catch (e) {
          // ignore
        }
      }
    }, 300);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleTogglePlay = () => {
    playClickSFX();
    const activeP = getActivePlayer();
    if (!activeP) return;

    if (isPlaying) {
      if (typeof activeP.pauseVideo === 'function') {
        activeP.pauseVideo();
      }
      setIsPlaying(false);
    } else {
      if (typeof activeP.playVideo === 'function') {
        activeP.playVideo();
      }
      setIsPlaying(true);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setVolume(val);
    volumeRef.current = val;

    const activeP = getActivePlayer();
    if (activeP && typeof activeP.setVolume === 'function') {
      activeP.setVolume(val);
    }
    setIsMuted(val === 0);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetTime = Number(e.target.value);
    setCurrentTime(targetTime);

    // If seeking back before crossfade range, reset crossfade state
    if (targetTime < duration - 12) {
      crossfadeActiveRef.current = false;
      setIsMixing(false);
    }

    const activeP = getActivePlayer();
    if (activeP && typeof (activeP as unknown as { seekTo?: (t: number) => void }).seekTo === 'function') {
      (activeP as unknown as { seekTo: (time: number) => void }).seekTo(targetTime);
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const displayTime =
    timeDisplayMode === 'elapsed'
      ? formatTime(currentTime)
      : `-${formatTime(Math.max(0, duration - currentTime))}`;

  return (
    <div className="w-full max-w-[420px] bg-black/60 backdrop-blur-2xl p-3 sm:p-5 text-slate-100 flex flex-col gap-3 sm:gap-5 font-mono select-none">
      {/* Top Display Area: Spectrum Analyzer + Time & Bitrate Cards */}
      <div className="flex gap-2 sm:gap-4 items-start">
        {/* Spectrum Analyzer Display Box */}
        <div className="flex-1 h-24 sm:h-28 bg-black/80 rounded border border-white/10 p-1.5 sm:p-2 flex items-end gap-[2px] shadow-inner relative overflow-hidden">
          {/* Spectrum Bars */}
          {Array.from({ length: 18 }).map((_, i) => {
            const hPct = isPlaying
              ? Math.max(15, Math.floor(Math.sin(i * 0.8 + currentTime * 4) * 40 + 55))
              : 12;
            const isBright = i % 2 === 0;
            return (
              <div
                key={i}
                className={`flex-1 transition-all duration-100 ${
                  isMixing
                    ? 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]'
                    : isBright
                    ? 'bg-[#22FF66] shadow-[0_0_8px_#22FF66]'
                    : 'bg-[#22FF66] opacity-50'
                }`}
                style={{ height: `${hPct}%` }}
              />
            );
          })}

          {/* Auto Mixing Overlay Banner */}
          {isMixing && (
            <div className="absolute top-1 right-1 bg-cyan-950/90 text-cyan-300 border border-cyan-400 px-1.5 py-0.5 rounded text-[9px] font-bold flex items-center gap-1 animate-pulse">
              <Disc className="w-3 h-3 animate-spin text-cyan-400" />
              12S AUTO-CROSSFADING
            </div>
          )}
        </div>

        {/* Time and Bitrate Digital Counters */}
        <div className="w-24 sm:w-28 flex flex-col gap-1.5 sm:gap-2 shrink-0">
          <div
            onClick={() => setTimeDisplayMode((m) => (m === 'elapsed' ? 'remaining' : 'elapsed'))}
            className="h-11 sm:h-12 flex flex-col items-center justify-center bg-black/60 border border-white/10 rounded cursor-pointer hover:border-white/30 transition active:scale-95"
            title="Click to toggle Elapsed / Remaining time"
          >
            <span className={`text-lg sm:text-[22px] font-mono leading-none tracking-tighter ${
              isMixing ? 'text-cyan-300 drop-shadow-[0_0_8px_#22d3ee]' : 'text-[#22FF66] drop-shadow-[0_0_8px_#22FF66]'
            }`}>
              {displayTime}
            </span>
          </div>
          <div className="h-11 sm:h-12 flex flex-col items-center justify-center bg-black/60 border border-white/10 rounded">
            <span className="text-[9px] sm:text-[10px] font-mono text-[#22FF66] uppercase tracking-wider">
              {kbps} kbps
            </span>
            <span className="text-[9px] sm:text-[10px] font-mono text-[#22FF66] uppercase tracking-wider">
              44.1 khz
            </span>
          </div>
        </div>
      </div>

      {/* Marquee Track Title Box */}
      <div className="bg-black/80 p-2.5 border border-white/10 rounded">
        <marquee scrollamount="3" className="text-[#22FF66] font-mono text-base uppercase tracking-wider drop-shadow-[0_0_6px_#22FF66]">
          {isMixing ? '🎛️ 12-SECOND DUAL CROSSFADE AUTO-MIX ➔ ' : ''}Now Playing: {currentTrack.title} - {currentTrack.artist} ({currentTrack.album || 'Sunrise Cyber Cafe Master'})
        </marquee>
      </div>

      {/* Seek Progress Bar Slider */}
      <div className="relative h-2 w-full bg-white/10 rounded-full overflow-hidden cursor-pointer">
        <div
          className={`h-full transition-all ${
            isMixing
              ? 'bg-gradient-to-r from-cyan-500 to-blue-400 shadow-[0_0_10px_#22d3ee]'
              : 'bg-gradient-to-r from-blue-500 to-cyan-400 shadow-[0_0_10px_#3B82F6]'
          }`}
          style={{ width: `${Math.min(100, (currentTime / (duration || 240)) * 100)}%` }}
        />
        <input
          type="range"
          min="0"
          max={duration || 240}
          value={currentTime}
          onChange={handleSeek}
          className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
        />
      </div>

      {/* Main Transport Control Buttons */}
      <div className="flex flex-wrap justify-between items-center gap-2 px-1">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              playClickSFX();
              handlePrevWithShuffle();
            }}
            className="w-10 h-10 flex items-center justify-center bg-white/5 border border-white/10 rounded text-white text-xs hover:bg-white/10 active:bg-blue-600 transition-colors"
            title="Previous Track"
          >
            PREV
          </button>

          <button
            onClick={handleTogglePlay}
            className="w-12 h-12 flex items-center justify-center bg-white rounded-full text-black shadow-[0_0_15px_rgba(255,255,255,0.4)] hover:scale-105 active:scale-95 transition-transform"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-black text-black" />
            ) : (
              <Play className="w-5 h-5 fill-black text-black ml-0.5" />
            )}
          </button>

          <button
            onClick={() => {
              playClickSFX();
              handleNextWithShuffle();
            }}
            className="w-10 h-10 flex items-center justify-center bg-white/5 border border-white/10 rounded text-white text-xs hover:bg-white/10 active:bg-blue-600 transition-colors"
            title="Next Track"
          >
            NEXT
          </button>
        </div>

        {/* Shuffle, Repeat & 12s Crossfade Auto-Mix Buttons */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => {
              playClickSFX();
              setIsShuffle(!isShuffle);
            }}
            className={`px-2.5 h-8 border rounded text-[10px] font-bold tracking-widest transition ${
              isShuffle
                ? 'bg-white/10 border-green-400 text-[#22FF66]'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
            title="Randomize track queue"
          >
            SHUFFLE
          </button>

          <button
            onClick={() => {
              playClickSFX();
              setIsRepeat(!isRepeat);
            }}
            className={`px-2.5 h-8 border rounded text-[10px] font-bold tracking-widest transition ${
              isRepeat
                ? 'bg-white/10 border-green-400 text-[#22FF66]'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
            title="Loop playlist"
          >
            REPEAT
          </button>

          <button
            onClick={() => {
              playClickSFX();
              setIsCrossfade(!isCrossfade);
            }}
            className={`px-2.5 h-8 border rounded text-[10px] font-bold tracking-wider transition ${
              isCrossfade
                ? 'bg-cyan-950/80 border-cyan-400 text-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.5)]'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
            title="Auto Crossfade 12 seconds end / 12 seconds start"
          >
            X-FADE 12S
          </button>
        </div>
      </div>

      {/* Volume Bar */}
      <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              playClickSFX();
              setIsMuted(!isMuted);
            }}
            className="text-white/60 hover:text-white"
          >
            {isMuted || volume === 0 ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-[#22FF66]" />}
          </button>
          <input
            type="range"
            min="0"
            max="100"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            className="w-24 h-1.5 bg-white/10 rounded appearance-none cursor-pointer accent-[#22FF66]"
          />
        </div>

        {isCrossfade && (
          <span className="text-[9px] text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            12s Dual Crossfade On
          </span>
        )}
      </div>

      {/* Invisible YouTube Dual Deck IFrame Containers */}
      <div className="hidden">
        <div id="yt-player-deck-a" />
        <div id="yt-player-deck-b" />
      </div>
    </div>
  );
};
