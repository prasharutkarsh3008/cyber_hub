import React, { useState } from 'react';
import { Track } from '../types';
import { playClickSFX } from '../services/audioService';
import {
  ListMusic,
  Plus,
  Search,
  Trash2,
  Music,
  Youtube,
  Play,
  RotateCcw,
  Check,
} from 'lucide-react';

interface WinampPlaylistProps {
  tracks: Track[];
  currentTrack: Track;
  onTrackSelect: (track: Track) => void;
  onAddTrack: (track: Track) => void;
  onRemoveTrack: (id: string) => void;
  onResetPlaylist: () => void;
  onLoadCustomPlaylist: (playlistId: string) => void;
  playlistId: string;
}

export const WinampPlaylist: React.FC<WinampPlaylistProps> = ({
  tracks,
  currentTrack,
  onTrackSelect,
  onAddTrack,
  onRemoveTrack,
  onResetPlaylist,
  onLoadCustomPlaylist,
  playlistId,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [customArtist, setCustomArtist] = useState('');
  const [customYtId, setCustomYtId] = useState('');
  const [customPlaylistInput, setCustomPlaylistInput] = useState(playlistId);
  const [playlistSuccess, setPlaylistSuccess] = useState(false);

  const filteredTracks = tracks.filter(
    (t) =>
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.artist.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDuration = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleAddCustomTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle || !customYtId) return;

    // Extract youtube ID if full URL pasted
    let ytId = customYtId.trim();
    if (ytId.includes('v=')) {
      ytId = ytId.split('v=')[1].split('&')[0];
    } else if (ytId.includes('youtu.be/')) {
      ytId = ytId.split('youtu.be/')[1].split('?')[0];
    }

    const newTrack: Track = {
      id: `custom-${Date.now()}`,
      youtubeId: ytId,
      title: customTitle.trim(),
      artist: customArtist.trim() || 'Custom Artist',
      duration: 210,
      kbps: 128,
    };

    onAddTrack(newTrack);
    setCustomTitle('');
    setCustomArtist('');
    setCustomYtId('');
    setShowAddModal(false);
    playClickSFX();
  };

  const handleLoadPlaylistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let plId = customPlaylistInput.trim();
    if (plId.includes('list=')) {
      plId = plId.split('list=')[1].split('&')[0];
    }
    if (plId) {
      onLoadCustomPlaylist(plId);
      setPlaylistSuccess(true);
      setTimeout(() => setPlaylistSuccess(false), 2000);
      playClickSFX();
    }
  };

  return (
    <div className="w-full max-w-[440px] flex-1 bg-black/60 backdrop-blur-2xl p-2.5 sm:p-3 text-slate-100 font-mono text-xs flex flex-col justify-between select-none min-h-[340px] sm:min-h-[380px]">
      {/* Header Bar */}
      <div className="p-2.5 sm:p-3 bg-white/5 border-b border-white/10 rounded-t-lg flex justify-between items-center mb-2">
        <span className="text-[11px] font-bold text-white/70 uppercase tracking-widest">
          Playlist Editor
        </span>
        <span className="text-[10px] text-blue-400 font-bold">
          {tracks.length} tracks [{Math.floor(tracks.reduce((acc, t) => acc + t.duration, 0) / 60)} mins]
        </span>
      </div>

      {/* Search & YouTube Playlist Link Bar */}
  

      {/* Custom Add Track Form Modal */}
      {showAddModal && (
        <form
          onSubmit={handleAddCustomTrack}
          className="bg-black/80 border border-blue-500/40 p-2.5 rounded mb-2 space-y-2"
        >
          <div className="font-bold text-blue-400 text-[11px] flex items-center justify-between">
            <span>Add Custom Track to Winamp</span>
            <button
              type="button"
              onClick={() => setShowAddModal(false)}
              className="text-white/40 hover:text-white"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Track Title"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              className="bg-black border border-white/10 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
              required
            />
            <input
              type="text"
              placeholder="Artist Name"
              value={customArtist}
              onChange={(e) => setCustomArtist(e.target.value)}
              className="bg-black border border-white/10 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
            />
          </div>
          <input
            type="text"
            placeholder="YouTube Video ID or Link (e.g. 501m9xX2u1k)"
            value={customYtId}
            onChange={(e) => setCustomYtId(e.target.value)}
            className="w-full bg-black border border-white/10 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-blue-500 font-mono"
            required
          />
          <button
            type="submit"
            className="w-full py-1 bg-[#22FF66] hover:brightness-110 text-black font-bold rounded text-xs transition"
          >
            Confirm & Save to Playlist
          </button>
        </form>
      )}

      {/* Playlist Items Scrollable Container */}
      <div className="flex-1 overflow-y-auto max-h-[220px] p-2 flex flex-col gap-1">
        {filteredTracks.length === 0 ? (
          <div className="p-4 text-center text-white/40">No tracks found.</div>
        ) : (
          filteredTracks.map((track, idx) => {
            const isCurrent = track.id === currentTrack.id;
            return (
              <div
                key={track.id}
                onClick={() => {
                  playClickSFX();
                  onTrackSelect(track);
                }}
                className={
                  isCurrent
                    ? 'p-2 bg-blue-600/30 border border-blue-500/30 rounded flex items-center gap-3 cursor-default'
                    : 'p-2 hover:bg-white/5 rounded flex items-center gap-3 group transition-colors cursor-pointer'
                }
              >
                <span
                  className={
                    isCurrent
                      ? 'text-[#22FF66] font-mono text-xs'
                      : 'text-white/40 font-mono text-xs group-hover:text-white'
                  }
                >
                  {(idx + 1).toString().padStart(2, '0')}.
                </span>

                <span
                  className={
                    isCurrent
                      ? 'text-white text-xs font-medium truncate flex-1'
                      : 'text-white/70 text-xs truncate flex-1 group-hover:text-white'
                  }
                >
                  {track.title} - {track.artist}
                </span>

                <span className="text-white/40 text-[10px]">
                  {formatDuration(track.duration)}
                </span>

                {tracks.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      playClickSFX();
                      onRemoveTrack(track.id);
                    }}
                    className="opacity-60 sm:opacity-0 sm:group-hover:opacity-100 text-white/40 hover:text-red-400 p-1 rounded transition touch-manipulation"
                    title="Remove Track"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Playlist Footer Controls */}
      <div className="p-3 border-t border-white/10 bg-black/40 flex gap-2 rounded-b-lg">
        <button
          onClick={() => {
            playClickSFX();
            setShowAddModal(true);
          }}
          className="flex-1 h-8 bg-white/10 hover:bg-white/20 rounded text-white text-[10px] uppercase font-bold tracking-tighter transition"
        >
          Add
        </button>

        <button
          onClick={() => {
            playClickSFX();
            if (currentTrack && tracks.length > 1) {
              onRemoveTrack(currentTrack.id);
            }
          }}
          className="flex-1 h-8 bg-white/10 hover:bg-white/20 rounded text-white text-[10px] uppercase font-bold tracking-tighter transition"
        >
          Rem
        </button>

        <button
          onClick={() => {
            playClickSFX();
            onResetPlaylist();
          }}
          className="flex-1 h-8 bg-white/10 hover:bg-white/20 rounded text-white text-[10px] uppercase font-bold tracking-tighter transition"
        >
          Reset
        </button>
      </div>
    </div>
  );
};
