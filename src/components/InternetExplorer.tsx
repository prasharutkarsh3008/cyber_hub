import React, { useState } from 'react';
import { playClickSFX } from '../services/audioService';
import {
  Globe,
  ArrowLeft,
  ArrowRight,
  RotateCw,
  Home,
  Search,
  Users,
  MessageSquare,
  Sparkles,
  Gamepad2,
  Bookmark,
  History,
  Settings,
  X,
  ExternalLink,
  Flame,
  Star,
  CheckCircle,
  Play,
} from 'lucide-react';

interface HistoryItem {
  title: string;
  url: string;
  time: string;
}

export const InternetExplorer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'google' | 'yahoo' | 'orkut' | 'games'>('google');
  const [url, setUrl] = useState('http://www.google.com');

  // Bookmarks & History
  const [showFavoritesMenu, setShowFavoritesMenu] = useState(false);
  const [showHistoryDrawer, setShowHistoryDrawer] = useState(false);
  const [showOptionsModal, setShowOptionsModal] = useState(false);
  const [homePage, setHomePage] = useState('http://www.google.com');
  const [popupBlocker, setPopupBlocker] = useState(true);

  const [historyList, setHistoryList] = useState<HistoryItem[]>([
    { title: 'Google Search (2004)', url: 'http://www.google.com', time: '10:01 AM' },
    { title: 'orkut - Rahul\'s Profile', url: 'http://www.orkut.com/profile/rahul_2004', time: '10:03 AM' },
    { title: 'Yahoo! India Portal', url: 'http://in.yahoo.com', time: '10:05 AM' },
  ]);

  // Google 2004 state
  const [googleQuery, setGoogleQuery] = useState('');
  const [googleCategory, setGoogleCategory] = useState<'web' | 'images' | 'news' | 'froogle'>('web');
  const [googleResults, setGoogleResults] = useState<{ title: string; url: string; snippet: string }[] | null>(null);

  // Yahoo 2004 state
  const [yahooQuery, setYahooQuery] = useState('');
  const [yahooNewsIndex, setYahooNewsIndex] = useState(0);

  // Orkut 2004 state
  const [orkutView, setOrkutView] = useState<'scraps' | 'communities' | 'testimonials'>('scraps');
  const [scraps, setScraps] = useState([
    { id: '1', author: 'Priya_Angel_x', text: 'Hey Rahul! Did u send that Atif Aslam song on Bluetooth?? Plz scrap back!', time: '10:14 AM' },
    { id: '2', author: 'Gamer_Sumit', text: 'CS 1.6 match today at 5 PM at Sunrise Cyber Cafe! Be ready on PC-04!!', time: '09:45 AM' },
    { id: '3', author: 'Amit_90s', text: 'Happy friendship day bro!! Check out my winamp playlist!', time: 'Yesterday' },
  ]);
  const [newScrap, setNewScrap] = useState('');
  const [joinedCommunities, setJoinedCommunities] = useState<string[]>([
    'Atif Aslam Fan Club India',
    'Counter-Strike 1.6 PC Cafe Legends',
  ]);

  // Flash Mini Game state
  const [miniGameScore, setMiniGameScore] = useState(0);
  const [miniGameTargetPos, setMiniGameTargetPos] = useState({ x: 50, y: 50 });

  const navigateTo = (newUrl: string, tab: 'google' | 'yahoo' | 'orkut' | 'games', title: string) => {
    playClickSFX();
    setUrl(newUrl);
    setActiveTab(tab);
    setHistoryList((prev) => [
      { title, url: newUrl, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
      ...prev,
    ]);
  };

  const handleGoogleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!googleQuery.trim()) return;
    playClickSFX();

    const q = googleQuery.toLowerCase();
    let mockResults = [
      {
        title: `${googleQuery} - Official 2004 Download Portal`,
        url: `http://www.downloads2004.com/search?q=${encodeURIComponent(googleQuery)}`,
        snippet: `Find top rated ${googleQuery} downloads for Windows XP. High speed 56kbps / LAN mirror links available.`,
      },
      {
        title: `${googleQuery} - Cyber Cafe PC-04 Community Thread`,
        url: `http://forums.planetcs.com/thread/2004/${encodeURIComponent(googleQuery)}`,
        snippet: `Discussing ${googleQuery} on Sunrise Cyber Cafe local intranet. 42 replies.`,
      },
      {
        title: `Wikipedia: ${googleQuery}`,
        url: `http://en.wikipedia.org/wiki/${encodeURIComponent(googleQuery)}`,
        snippet: `Free encyclopedia article regarding ${googleQuery} technology, history, and usage in 2004.`,
      },
    ];

    if (q.includes('cs') || q.includes('strike') || q.includes('cheat')) {
      mockResults = [
        {
          title: 'Counter-Strike 1.6 Official Server List & Console Commands',
          url: 'http://www.planetcs.com/1.6/cheats_and_binds',
          snippet: 'Complete list of developer console commands (cl_crosshair_color, fps_max 101, rate 25000) for DE_DUST2 PC cafe matches.',
        },
        {
          title: 'CS 1.6 LAN Server Config - Sunrise Cyber Cafe',
          url: 'http://192.168.1.104/cs16_config.cfg',
          snippet: 'PC-04 preconfigured autoexec.cfg with fast weapon switch and custom netcode tweaks.',
        },
      ];
    } else if (q.includes('atif') || q.includes('song') || q.includes('mp3')) {
      mockResults = [
        {
          title: 'Atif Aslam - Aadat & Woh Lamhe (2004 Album) High Quality MP3',
          url: 'http://www.songs2004.com/atif_aslam/aadat_320kbps',
          snippet: 'Download 128kbps / 320kbps MP3 tracks for Winamp 2.9 media player.',
        },
      ];
    }

    setGoogleResults(mockResults);
  };

  const handleSendScrap = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newScrap.trim()) return;
    setScraps([
      { id: Date.now().toString(), author: 'You (PC-04)', text: newScrap.trim(), time: 'Just now' },
      ...scraps,
    ]);
    setNewScrap('');
    playClickSFX();
  };

  const handleFlashMiniGameClick = () => {
    playClickSFX();
    setMiniGameScore((s) => s + 10);
    setMiniGameTargetPos({
      x: Math.floor(Math.random() * 80 + 10),
      y: Math.floor(Math.random() * 70 + 15),
    });
  };

  return (
    <div className="flex-1 bg-[#ece9d8] text-slate-800 font-sans flex flex-col h-full overflow-hidden select-none relative">
      {/* IE 6 Windows XP Metallic Top Header */}
      <div className="bg-gradient-to-b from-[#f6f6f0] via-[#e2ded0] to-[#d6d1c0] border-b border-[#a09a8a] p-1 space-y-1">
        {/* Menu Bar */}
        <div className="flex items-center gap-3 text-xs text-slate-800 px-1 font-sans">
          <span className="hover:bg-blue-600 hover:text-white px-1.5 py-0.5 rounded cursor-pointer">File</span>
          <span className="hover:bg-blue-600 hover:text-white px-1.5 py-0.5 rounded cursor-pointer">Edit</span>
          <span className="hover:bg-blue-600 hover:text-white px-1.5 py-0.5 rounded cursor-pointer">View</span>

          {/* Favorites Dropdown Toggle */}
          <div className="relative">
            <span
              onClick={() => {
                playClickSFX();
                setShowFavoritesMenu(!showFavoritesMenu);
              }}
              className="hover:bg-blue-600 hover:text-white px-1.5 py-0.5 rounded cursor-pointer font-bold text-blue-900 flex items-center gap-1"
            >
              <Bookmark className="w-3 h-3 text-yellow-600" /> Favorites ▾
            </span>

            {showFavoritesMenu && (
              <div className="absolute top-6 left-0 bg-[#fff] border-2 border-[#716f64] shadow-lg rounded-sm py-1 w-52 z-50 text-xs">
                <div className="px-3 py-1 font-bold text-slate-500 border-b border-slate-200">2004 Cyber Bookmarks</div>
                <button
                  onClick={() => {
                    setShowFavoritesMenu(false);
                    window.open('https://www.linkedin.com/in/utkarsh-prashar-7037081a3/', '_blank');
                  }}
                  className="w-full text-left px-3 py-1 hover:bg-blue-600 hover:text-white flex items-center gap-2 font-semibold text-blue-900"
                >
                  <span>💼</span> Prashar Utkarsh - LinkedIn
                </button>
                <button
                  onClick={() => {
                    setShowFavoritesMenu(false);
                    navigateTo('http://www.google.com', 'google', 'Google Search');
                  }}
                  className="w-full text-left px-3 py-1 hover:bg-blue-600 hover:text-white flex items-center gap-2"
                >
                  <span>🔍</span> Google Search (2004)
                </button>
                <button
                  onClick={() => {
                    setShowFavoritesMenu(false);
                    navigateTo('http://in.yahoo.com', 'yahoo', 'Yahoo! India Portal');
                  }}
                  className="w-full text-left px-3 py-1 hover:bg-blue-600 hover:text-white flex items-center gap-2"
                >
                  <span>🟣</span> Yahoo! India Portal
                </button>
                <button
                  onClick={() => {
                    setShowFavoritesMenu(false);
                    navigateTo('http://www.orkut.com/profile/rahul_2004', 'orkut', 'orkut - Rahul\'s Profile');
                  }}
                  className="w-full text-left px-3 py-1 hover:bg-blue-600 hover:text-white flex items-center gap-2"
                >
                  <span>🌸</span> orkut Social Network
                </button>
                <button
                  onClick={() => {
                    setShowFavoritesMenu(false);
                    navigateTo('http://www.miniclip.com/flashgames', 'games', 'Miniclip Flash Arcade');
                  }}
                  className="w-full text-left px-3 py-1 hover:bg-blue-600 hover:text-white flex items-center gap-2"
                >
                  <span>🕹️</span> Miniclip Flash Arcade
                </button>
              </div>
            )}
          </div>

          <span
            onClick={() => {
              playClickSFX();
              setShowHistoryDrawer(!showHistoryDrawer);
            }}
            className="hover:bg-blue-600 hover:text-white px-1.5 py-0.5 rounded cursor-pointer flex items-center gap-1"
          >
            <History className="w-3 h-3" /> History
          </span>

          <span
            onClick={() => {
              playClickSFX();
              setShowOptionsModal(true);
            }}
            className="hover:bg-blue-600 hover:text-white px-1.5 py-0.5 rounded cursor-pointer flex items-center gap-1"
          >
            <Settings className="w-3 h-3" /> Internet Options
          </span>
        </div>

        {/* Navigation Toolbar + Address Bar */}
        <div className="flex items-center gap-1 pt-1">
          <button
            onClick={() => navigateTo('http://www.google.com', 'google', 'Google Search')}
            className="p-1.5 bg-[#e4dfd0] hover:bg-white border border-[#9b9484] rounded text-slate-700 active:translate-y-0.5 transition"
            title="Back to Google"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <button
            className="p-1.5 bg-[#e4dfd0] border border-[#9b9484] rounded text-slate-400 cursor-not-allowed"
            title="Forward"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => playClickSFX()}
            className="p-1.5 bg-[#e4dfd0] hover:bg-white border border-[#9b9484] rounded text-slate-700 active:translate-y-0.5 transition"
            title="Refresh Page"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => navigateTo(homePage, 'google', 'Home')}
            className="p-1.5 bg-[#e4dfd0] hover:bg-white border border-[#9b9484] rounded text-slate-700 active:translate-y-0.5 transition"
            title="Go Home"
          >
            <Home className="w-3.5 h-3.5" />
          </button>

          {/* Address URL Box */}
          <div className="flex-1 flex items-center bg-white border border-[#716f64] px-2 py-0.5 text-xs font-mono shadow-inner">
            <Globe className="w-3.5 h-3.5 text-blue-600 mr-2 shrink-0" />
            <span className="text-slate-400 mr-1 select-none">Address:</span>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full focus:outline-none text-slate-900 font-bold"
            />
          </div>

          <button
            onClick={() => playClickSFX()}
            className="px-2.5 py-1 bg-gradient-to-b from-green-500 to-green-700 hover:from-green-400 hover:to-green-600 text-white font-extrabold text-xs rounded border border-green-800 shadow"
          >
            Go
          </button>
        </div>

        {/* Website Tabs Bar */}
        <div className="flex items-center gap-1 pt-1.5 text-xs font-medium border-t border-[#c2bdae] mt-1">
          <button
            onClick={() => navigateTo('http://www.google.com', 'google', 'Google Search (2004)')}
            className={`px-3 py-1 rounded-t flex items-center gap-1 border border-b-0 ${
              activeTab === 'google'
                ? 'bg-white border-[#716f64] font-extrabold text-blue-700 shadow-sm'
                : 'bg-[#d8d3c4] border-[#a09a8a] text-slate-700 hover:bg-[#eae5d7]'
            }`}
          >
            <Search className="w-3.5 h-3.5 text-blue-600" />
            <span>Google 2004</span>
          </button>

          <button
            onClick={() => navigateTo('http://in.yahoo.com', 'yahoo', 'Yahoo! India Portal')}
            className={`px-3 py-1 rounded-t flex items-center gap-1 border border-b-0 ${
              activeTab === 'yahoo'
                ? 'bg-white border-[#716f64] font-extrabold text-purple-700 shadow-sm'
                : 'bg-[#d8d3c4] border-[#a09a8a] text-slate-700 hover:bg-[#eae5d7]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            <span>Yahoo! 2004</span>
          </button>

          <button
            onClick={() => navigateTo('http://www.orkut.com/profile/rahul_2004', 'orkut', 'orkut - Rahul\'s Profile')}
            className={`px-3 py-1 rounded-t flex items-center gap-1 border border-b-0 ${
              activeTab === 'orkut'
                ? 'bg-white border-[#716f64] font-extrabold text-pink-600 shadow-sm'
                : 'bg-[#d8d3c4] border-[#a09a8a] text-slate-700 hover:bg-[#eae5d7]'
            }`}
          >
            <Users className="w-3.5 h-3.5 text-pink-500" />
            <span>orkut</span>
          </button>

          <button
            onClick={() => navigateTo('http://www.miniclip.com/flashgames', 'games', 'Miniclip Flash Arcade')}
            className={`px-3 py-1 rounded-t flex items-center gap-1 border border-b-0 ${
              activeTab === 'games'
                ? 'bg-white border-[#716f64] font-extrabold text-amber-700 shadow-sm'
                : 'bg-[#d8d3c4] border-[#a09a8a] text-slate-700 hover:bg-[#eae5d7]'
            }`}
          >
            <Gamepad2 className="w-3.5 h-3.5 text-amber-600" />
            <span>Miniclip Arcade</span>
          </button>
        </div>
      </div>

      {/* Main Container Body */}
      <div className="flex-1 overflow-hidden flex relative">
        {/* History Sidebar Drawer */}
        {showHistoryDrawer && (
          <div className="w-56 bg-[#f5f3e9] border-r border-[#a09a8a] p-2 flex flex-col justify-between shrink-0 font-sans z-20">
            <div>
              <div className="flex items-center justify-between border-b border-[#a09a8a] pb-1 mb-2 font-bold text-xs text-slate-800">
                <span className="flex items-center gap-1">
                  <History className="w-3.5 h-3.5 text-blue-600" /> Visited Pages
                </span>
                <button onClick={() => setShowHistoryDrawer(false)} className="hover:text-red-600">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-1">
                {historyList.map((h, i) => (
                  <div
                    key={i}
                    onClick={() => {
                      setUrl(h.url);
                      playClickSFX();
                    }}
                    className="p-1.5 bg-white hover:bg-blue-100 rounded border border-slate-300 cursor-pointer text-[11px]"
                  >
                    <div className="font-bold text-slate-800 truncate">{h.title}</div>
                    <div className="text-[9px] text-blue-600 font-mono truncate">{h.url}</div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                setHistoryList([]);
                playClickSFX();
              }}
              className="w-full py-1 bg-slate-200 hover:bg-slate-300 text-slate-700 text-[10px] rounded border border-slate-400 font-bold"
            >
              Clear History
            </button>
          </div>
        )}

        {/* WEBSITE CONTENT VIEWPORT */}
        <div className="flex-1 overflow-y-auto p-4 bg-white text-slate-800">
          {/* 1. GOOGLE 2004 CLASSIC */}
          {activeTab === 'google' && (
            <div className="max-w-xl mx-auto space-y-5 pt-2">
              {/* Google Category Selector */}
              <div className="flex justify-center gap-4 text-xs border-b pb-2 text-slate-600">
                <span
                  onClick={() => setGoogleCategory('web')}
                  className={`cursor-pointer font-bold ${googleCategory === 'web' ? 'text-black border-b-2 border-blue-600 pb-2' : 'hover:underline'}`}
                >
                  Web
                </span>
                <span
                  onClick={() => setGoogleCategory('images')}
                  className={`cursor-pointer font-bold ${googleCategory === 'images' ? 'text-black border-b-2 border-blue-600 pb-2' : 'hover:underline'}`}
                >
                  Images
                </span>
                <span
                  onClick={() => setGoogleCategory('news')}
                  className={`cursor-pointer font-bold ${googleCategory === 'news' ? 'text-black border-b-2 border-blue-600 pb-2' : 'hover:underline'}`}
                >
                  News
                </span>
                <span
                  onClick={() => setGoogleCategory('froogle')}
                  className={`cursor-pointer font-bold ${googleCategory === 'froogle' ? 'text-black border-b-2 border-blue-600 pb-2' : 'hover:underline'}`}
                >
                  Froogle
                </span>
              </div>

              {/* Google Logo */}
              <div className="text-center pt-2">
                <h1 className="text-4xl font-serif font-extrabold tracking-tight">
                  <span className="text-blue-600">G</span>
                  <span className="text-red-500">o</span>
                  <span className="text-amber-500">o</span>
                  <span className="text-blue-600">g</span>
                  <span className="text-green-600">l</span>
                  <span className="text-red-500">e</span>
                </h1>
                <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                  Search 4,285,199,774 web pages in 2004
                </div>
              </div>

              {/* Search Input Box */}
              <form onSubmit={handleGoogleSearch} className="space-y-3">
                <div className="flex justify-center">
                  <input
                    type="text"
                    value={googleQuery}
                    onChange={(e) => setGoogleQuery(e.target.value)}
                    placeholder="Search CS 1.6 cheats, Atif Aslam MP3, Winamp skins..."
                    className="w-full max-w-md border-2 border-slate-400 focus:border-blue-600 px-3 py-1.5 text-sm focus:outline-none rounded-xs shadow-inner"
                  />
                </div>

                <div className="flex justify-center gap-2">
                  <button
                    type="submit"
                    className="px-3 py-1 bg-slate-200 hover:bg-slate-300 border border-slate-400 rounded text-xs font-bold text-slate-800 shadow-xs"
                  >
                    Google Search
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setGoogleQuery('Counter Strike 1.6 PC-04 LAN');
                      handleGoogleSearch();
                    }}
                    className="px-3 py-1 bg-slate-200 hover:bg-slate-300 border border-slate-400 rounded text-xs font-bold text-slate-800 shadow-xs"
                  >
                    I'm Feeling Lucky
                  </button>
                </div>
              </form>

              {/* Search Results Display */}
              {googleResults && (
                <div className="space-y-3 pt-3 border-t border-slate-200">
                  <div className="text-xs text-slate-500">
                    Results 1 - 3 of about 14,200 for <strong>{googleQuery}</strong> (0.08 seconds)
                  </div>

                  {googleResults.map((r, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <a href={r.url} onClick={(e) => e.preventDefault()} className="text-sm font-bold text-blue-800 hover:underline">
                        {r.title}
                      </a>
                      <div className="text-xs text-slate-700 leading-snug">{r.snippet}</div>
                      <div className="text-[10px] text-green-700 font-mono">{r.url} - Cached - Similar pages</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 2. YAHOO! 2004 PORTAL */}
          {activeTab === 'yahoo' && (
            <div className="max-w-2xl mx-auto space-y-4">
              <div className="bg-gradient-to-r from-purple-800 to-indigo-900 text-white p-3 rounded-t flex items-center justify-between shadow">
                <div>
                  <h1 className="text-2xl font-black font-serif tracking-wider">YAHOO! INDIA</h1>
                  <p className="text-[10px] text-purple-200">Sunrise Cyber Cafe PC-04 Edition</p>
                </div>
                <div className="text-right text-xs">
                  <div className="font-bold">Welcome, Rahul!</div>
                  <div className="text-[10px] text-yellow-300">Mail (3 Unread) | Yahoo! Messenger</div>
                </div>
              </div>

              {/* Search Bar */}
              <div className="bg-purple-50 p-2.5 rounded border border-purple-200 flex gap-2">
                <input
                  type="text"
                  placeholder="Search Yahoo! Web & Directory..."
                  value={yahooQuery}
                  onChange={(e) => setYahooQuery(e.target.value)}
                  className="flex-1 border border-purple-300 px-3 py-1 text-xs focus:outline-none"
                />
                <button
                  onClick={() => playClickSFX()}
                  className="px-4 py-1 bg-purple-700 hover:bg-purple-600 text-white font-bold text-xs rounded"
                >
                  Search Web
                </button>
              </div>

              {/* Yahoo! Services Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded space-y-1">
                  <div className="font-bold text-purple-800 border-b pb-1">Top Cyber Songs</div>
                  <div className="text-slate-700">1. Atif Aslam - Aadat</div>
                  <div className="text-slate-700">2. KK - Yaaron</div>
                  <div className="text-slate-700">3. Euphoria - Maeri</div>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded space-y-1">
                  <div className="font-bold text-purple-800 border-b pb-1">Yahoo! Games</div>
                  <div className="text-slate-700">• Bejeweled Deluxe</div>
                  <div className="text-slate-700">• TextTwist Flash</div>
                  <div className="text-slate-700">• Pool 8-Ball Online</div>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded space-y-1">
                  <div className="font-bold text-purple-800 border-b pb-1">2004 Headlines</div>
                  <div className="text-slate-700">• CS 1.6 LAN Tournament starts today</div>
                  <div className="text-slate-700">• Winamp 2.9 skin updates live</div>
                </div>
              </div>
            </div>
          )}

          {/* 3. ORKUT 2004 SOCIAL NETWORK */}
          {activeTab === 'orkut' && (
            <div className="max-w-2xl mx-auto space-y-4">
              <div className="bg-pink-50 border border-pink-300 p-4 rounded-lg flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-pink-600 font-serif">orkut</h1>
                  <p className="text-xs text-slate-600">Rahul's Profile | Sunrise Cyber Cafe Regular</p>
                </div>
                <div className="text-xs text-pink-700 bg-pink-100 px-3 py-1 rounded-full font-bold border border-pink-300">
                  Fans: 42 | Trusty: ⭐⭐⭐⭐⭐
                </div>
              </div>

              {/* Orkut Sub-Tabs */}
              <div className="flex gap-2 border-b border-pink-200 pb-2 text-xs font-bold">
                <button
                  onClick={() => setOrkutView('scraps')}
                  className={`px-3 py-1 rounded ${orkutView === 'scraps' ? 'bg-pink-600 text-white' : 'bg-pink-100 text-pink-700'}`}
                >
                  Scrapbook ({scraps.length})
                </button>
                <button
                  onClick={() => setOrkutView('communities')}
                  className={`px-3 py-1 rounded ${orkutView === 'communities' ? 'bg-pink-600 text-white' : 'bg-pink-100 text-pink-700'}`}
                >
                  Communities ({joinedCommunities.length})
                </button>
              </div>

              {orkutView === 'scraps' && (
                <div className="bg-white border border-slate-200 rounded p-4 space-y-3 shadow-sm">
                  <form onSubmit={handleSendScrap} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Post a scrap to Rahul's wall..."
                      value={newScrap}
                      onChange={(e) => setNewScrap(e.target.value)}
                      className="flex-1 border border-pink-300 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-pink-500"
                    />
                    <button
                      type="submit"
                      className="px-4 py-1.5 bg-pink-600 hover:bg-pink-500 text-white font-bold text-xs rounded transition"
                    >
                      Post Scrap
                    </button>
                  </form>

                  <div className="space-y-2 pt-2">
                    {scraps.map((s) => (
                      <div key={s.id} className="bg-pink-50/60 p-2.5 rounded border border-pink-200 text-xs">
                        <div className="flex justify-between font-bold text-pink-700 mb-1">
                          <span>{s.author}</span>
                          <span className="text-[10px] text-slate-400 font-normal">{s.time}</span>
                        </div>
                        <p className="text-slate-700">{s.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {orkutView === 'communities' && (
                <div className="bg-white border border-slate-200 rounded p-4 space-y-3">
                  <div className="font-bold text-sm text-pink-700">Joined Orkut Communities:</div>
                  {joinedCommunities.map((c, i) => (
                    <div key={i} className="p-2 bg-pink-50 border border-pink-200 rounded text-xs flex items-center justify-between">
                      <span className="font-bold text-slate-800">🌸 {c}</span>
                      <span className="text-[10px] bg-pink-200 text-pink-800 px-2 py-0.5 rounded font-bold">12,400 Members</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 4. MINICLIP FLASH ARCADE */}
          {activeTab === 'games' && (
            <div className="max-w-xl mx-auto space-y-4">
              <div className="bg-gradient-to-r from-amber-600 to-orange-700 text-white p-3 rounded flex justify-between items-center shadow">
                <span className="font-bold text-base">MINICLIP FLASH ARCADE (2004)</span>
                <span className="text-xs text-amber-200">Macromedia Flash 7 Player</span>
              </div>

              {/* Interactive Flash Target Game Viewport */}
              <div className="bg-slate-950 p-4 rounded-lg border-2 border-amber-600 text-center space-y-3 relative overflow-hidden min-h-[220px] flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs text-amber-400 font-mono">
                  <span>FLASH GAME: HYPER CLICK 2004</span>
                  <span className="font-bold text-yellow-300">SCORE: {miniGameScore} PTS</span>
                </div>

                {/* Target Element */}
                <div className="relative flex-1 min-h-[140px]">
                  <button
                    onClick={handleFlashMiniGameClick}
                    style={{ left: `${miniGameTargetPos.x}%`, top: `${miniGameTargetPos.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 p-2 bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-black font-extrabold text-xs rounded-full border-2 border-white shadow-[0_0_15px_rgba(251,191,36,0.8)] active:scale-90 transition-transform"
                  >
                    🎯 CLICK ME!
                  </button>
                </div>

                <div className="text-[10px] text-amber-300 font-mono">
                  Click target to test Flash player response rate!
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Internet Options Settings Modal */}
      {showOptionsModal && (
        <div className="absolute inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-[#ece9d8] border-2 border-[#716f64] w-full max-w-sm rounded shadow-2xl p-3 space-y-3 text-xs font-sans">
            <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white px-2 py-1 font-bold flex justify-between items-center rounded-xs">
              <span>Internet Options</span>
              <button onClick={() => setShowOptionsModal(false)} className="hover:bg-red-600 px-1 rounded">
                ✕
              </button>
            </div>

            <div className="space-y-3 bg-white p-3 border border-[#a09a8a] rounded">
              <div>
                <label className="font-bold block text-slate-700 mb-1">Home page address:</label>
                <input
                  type="text"
                  value={homePage}
                  onChange={(e) => setHomePage(e.target.value)}
                  className="w-full border border-slate-400 px-2 py-1 text-xs"
                />
              </div>

              <div className="flex items-center justify-between border-t pt-2">
                <span className="font-bold text-slate-700">Block Pop-up Windows</span>
                <input
                  type="checkbox"
                  checked={popupBlocker}
                  onChange={(e) => setPopupBlocker(e.target.checked)}
                  className="w-4 h-4 cursor-pointer"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                onClick={() => {
                  playClickSFX();
                  setShowOptionsModal(false);
                }}
                className="px-4 py-1 bg-slate-200 hover:bg-slate-300 border border-slate-500 font-bold rounded"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {/* IE Status Bar */}
      <div className="bg-[#e4dfd0] border-t border-[#a09a8a] px-2 py-0.5 flex items-center justify-between text-[11px] text-slate-600 font-sans shrink-0">
        <span className="flex items-center gap-1">
          <CheckCircle className="w-3 h-3 text-emerald-600" /> Done
        </span>
        <span className="font-mono text-[10px]">Internet Explorer 6.0 (2004 SP2)</span>
      </div>
    </div>
  );
};
