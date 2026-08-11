import React, { useState } from 'react';
import { Track, Friend, ChatMessage } from '../types';
import { playClickSFX, playNudgeSFX } from '../services/audioService';
import {
  MessageSquare,
  Smile,
  Send,
  Bell,
  UserCheck,
  Music,
  Circle,
} from 'lucide-react';

interface MSNMessengerProps {
  currentTrack: Track;
}

export const MSNMessenger: React.FC<MSNMessengerProps> = ({ currentTrack }) => {
  const [myStatus, setMyStatus] = useState<'Online' | 'Busy' | 'Away'>('Online');
  const [activeFriendId, setActiveFriendId] = useState<string>('fr-1');
  const [inputMessage, setInputMessage] = useState('');
  const [isShaking, setIsShaking] = useState(false);

  const friends: Friend[] = [
    {
      id: 'fr-1',
      name: 'Priya_Angel_x',
      status: 'Online',
      customStatus: 'Scrap me on Orkut!! 🌸',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    },
    {
      id: 'fr-2',
      name: 'Gamer_Sumit_CS',
      status: 'Busy',
      customStatus: 'CS 1.6 de_dust2 server live!',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    },
    {
      id: 'fr-3',
      name: 'CyberCafe_Admin',
      status: 'Online',
      customStatus: 'Sunrise Cafe — Tea/Samosa ₹15',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    },
  ];

  const [chatHistories, setChatHistories] = useState<Record<string, ChatMessage[]>>({
    'fr-1': [
      { id: 'm1', sender: 'friend', friendId: 'fr-1', text: 'Hey Rahul!! Whatcha listening to on Winamp?', timestamp: '10:12 AM' },
    ],
    'fr-2': [
      { id: 'm2', sender: 'friend', friendId: 'fr-2', text: 'Bro join CS 1.6 LAN server on PC-04!!', timestamp: '10:05 AM' },
    ],
    'fr-3': [
      { id: 'm3', sender: 'friend', friendId: 'fr-3', text: 'Welcome to Sunrise Cyber Cafe! Let us know if you need Chai or Maggi.', timestamp: '10:00 AM' },
    ],
  });

  const activeFriend = friends.find((f) => f.id === activeFriendId) || friends[0];
  const messages = chatHistories[activeFriendId] || [];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: inputMessage.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const updatedHist = {
      ...chatHistories,
      [activeFriendId]: [...(chatHistories[activeFriendId] || []), userMsg],
    };
    setChatHistories(updatedHist);
    setInputMessage('');
    playClickSFX();

    // Trigger friend auto-reply
    setTimeout(() => {
      let replyText = 'Cool!! Let us chat on Yahoo Messenger or Orkut later!';
      if (activeFriendId === 'fr-1') {
        replyText = `Awesome song!! I love "${currentTrack.title}" by ${currentTrack.artist} too! ❤️`;
      } else if (activeFriendId === 'fr-2') {
        replyText = 'Roger that!! Fire in the hole!! 💣';
      } else if (activeFriendId === 'fr-3') {
        replyText = 'Order received! Your tea & snacks will be served to PC-04 shortly!';
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'friend',
        friendId: activeFriendId,
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setChatHistories((prev) => ({
        ...prev,
        [activeFriendId]: [...(prev[activeFriendId] || []), botMsg],
      }));
    }, 1200);
  };

  const handleNudge = () => {
    playNudgeSFX();
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);

    const nudgeMsg: ChatMessage = {
      id: `ndg-${Date.now()}`,
      sender: 'user',
      text: '💥 YOU HAVE JUST SENT A NUDGE!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isNudge: true,
    };

    setChatHistories((prev) => ({
      ...prev,
      [activeFriendId]: [...(prev[activeFriendId] || []), nudgeMsg],
    }));
  };

  return (
    <div
      className={`flex-1 bg-[#d8e6f3] text-slate-800 font-sans flex h-full select-none ${
        isShaking ? 'animate-nudge' : ''
      }`}
    >
      {/* Left Friends List Panel */}
      <div className="w-48 bg-slate-200/90 border-r border-slate-300 p-2 flex flex-col justify-between">
        <div className="space-y-3">
          {/* User Profile Header */}
          <div className="bg-white p-2 rounded border border-slate-300 shadow-sm space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs text-blue-900">Rahul (PC-04)</span>
              <span className="flex items-center gap-1 text-[10px] text-emerald-600 font-semibold">
                <Circle className="w-2 h-2 fill-emerald-500 text-emerald-500" />
                {myStatus}
              </span>
            </div>

            {/* Listening to Music Badge */}
            <div className="flex items-center gap-1 text-[10px] text-blue-700 bg-blue-50 p-1 rounded font-mono truncate">
              <Music className="w-3 h-3 text-blue-500 shrink-0" />
              <span className="truncate">🎵 {currentTrack.title}</span>
            </div>
          </div>

          {/* Friends Section */}
          <div>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 px-1">
              Contacts (Online 3)
            </div>
            <div className="space-y-1">
              {friends.map((friend) => (
                <div
                  key={friend.id}
                  onClick={() => {
                    setActiveFriendId(friend.id);
                    playClickSFX();
                  }}
                  className={`p-1.5 rounded cursor-pointer flex items-center gap-2 text-xs transition ${
                    activeFriendId === friend.id
                      ? 'bg-blue-600 text-white font-bold'
                      : 'hover:bg-slate-300 text-slate-700'
                  }`}
                >
                  <img
                    src={friend.avatar}
                    alt={friend.name}
                    className="w-6 h-6 rounded-full object-cover border"
                  />
                  <div className="truncate flex-1">
                    <div className="truncate">{friend.name}</div>
                    <div
                      className={`text-[9px] truncate ${
                        activeFriendId === friend.id ? 'text-blue-200' : 'text-slate-500'
                      }`}
                    >
                      {friend.customStatus}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* MSN Status Switcher */}
        <div className="border-t border-slate-300 pt-2 flex items-center justify-around text-[11px]">
          <button
            onClick={() => setMyStatus('Online')}
            className={`px-2 py-0.5 rounded ${myStatus === 'Online' ? 'bg-emerald-600 text-white' : 'text-slate-600'}`}
          >
            Online
          </button>
          <button
            onClick={() => setMyStatus('Busy')}
            className={`px-2 py-0.5 rounded ${myStatus === 'Busy' ? 'bg-red-600 text-white' : 'text-slate-600'}`}
          >
            Busy
          </button>
        </div>
      </div>

      {/* Right Active Chat Window */}
      <div className="flex-1 bg-white flex flex-col justify-between p-2">
        {/* Chat Header */}
        <div className="bg-slate-100 p-2 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src={activeFriend.avatar}
              alt={activeFriend.name}
              className="w-7 h-7 rounded-full object-cover border"
            />
            <div>
              <div className="font-bold text-xs text-slate-800">{activeFriend.name}</div>
              <div className="text-[10px] text-slate-500">{activeFriend.customStatus}</div>
            </div>
          </div>

          <button
            onClick={handleNudge}
            className="px-2.5 py-1 bg-yellow-400 hover:bg-yellow-300 text-black font-extrabold text-xs rounded border border-yellow-600 flex items-center gap-1 shadow active:scale-95 transition"
            title="Send Nudge (Shake Window!)"
          >
            <Bell className="w-3.5 h-3.5" />
            <span>NUDGE!</span>
          </button>
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto p-2 space-y-2 bg-slate-50/50 my-1 rounded border border-slate-200 min-h-[160px]">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col text-xs ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] p-2 rounded-lg ${
                  m.isNudge
                    ? 'bg-yellow-100 border border-yellow-400 text-yellow-900 font-bold text-center w-full'
                    : m.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-tr-none'
                    : 'bg-slate-200 text-slate-800 rounded-tl-none border border-slate-300'
                }`}
              >
                <div>{m.text}</div>
                <div
                  className={`text-[9px] text-right mt-0.5 ${
                    m.sender === 'user' ? 'text-blue-200' : 'text-slate-400'
                  }`}
                >
                  {m.timestamp}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Chat Input Bar */}
        <form onSubmit={handleSendMessage} className="flex gap-2 pt-1 border-t border-slate-200">
          <input
            type="text"
            placeholder="Type MSN message..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            className="flex-1 border border-slate-300 rounded px-2 py-1 text-xs focus:outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded flex items-center gap-1"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
  );
};
