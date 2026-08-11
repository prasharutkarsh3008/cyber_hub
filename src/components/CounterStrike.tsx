import React, { useState, useEffect } from 'react';
import {
  playCSRadioSFX,
  playGunshotSFX,
  playHeadshotSFX,
  playClickSFX,
} from '../services/audioService';
import {
  Target,
  Radio,
  Trophy,
  Zap,
  Globe,
  ShoppingCart,
  Crosshair,
  Volume2,
  RefreshCw,
  Flame,
  Shield,
  Award,
  Play,
  Users,
} from 'lucide-react';

interface Weapon {
  id: 'ak47' | 'awp' | 'deagle' | 'knife';
  name: string;
  code: string;
  damage: number;
  ammoMax: number;
  price: number;
  icon: string;
}

const WEAPONS: Weapon[] = [
  { id: 'ak47', name: 'CV-47 (AK-47)', code: 'B43', damage: 36, ammoMax: 30, price: 2500, icon: '🔫' },
  { id: 'awp', name: 'Magnum Sniper (AWP)', code: 'B46', damage: 115, ammoMax: 10, price: 4750, icon: '🎯' },
  { id: 'deagle', name: 'Night Hawk .50c (Deagle)', code: 'B14', damage: 54, ammoMax: 7, price: 650, icon: '💥' },
  { id: 'knife', name: 'Tactical Combat Knife', code: '3', damage: 65, ammoMax: 1, price: 0, icon: '🗡️' },
];

interface ServerInfo {
  id: string;
  name: string;
  map: string;
  players: string;
  ping: number;
  ip: string;
  type: string;
}

const SERVERS: ServerInfo[] = [
  { id: '1', name: '[CYBER-CAFE PC-04] DE_DUST2 24/7', map: 'de_dust2', players: '15/16', ping: 5, ip: '192.168.1.104:27015', type: 'LAN' },
  { id: '2', name: '[INDO-CS] CS_ASSAULT FAST RESPAWN', map: 'cs_assault', players: '12/16', ping: 12, ip: '192.168.1.108:27015', type: 'LAN' },
  { id: '3', name: '[DE_INFERNO] COMPETITIVE 5v5', map: 'de_inferno', players: '10/10', ping: 8, ip: '192.168.1.102:27015', type: 'LAN' },
  { id: '4', name: '[AWP ONLY] FY_ICEWORLD AIM', map: 'fy_iceworld', players: '8/12', ping: 15, ip: '192.168.1.110:27015', type: 'LAN' },
];

export const CounterStrike: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'arcade' | 'server' | 'buymenu' | 'soundboard'>('arcade');

  // Shooting Range State
  const [selectedWeapon, setSelectedWeapon] = useState<Weapon>(WEAPONS[0]);
  const [ammo, setAmmo] = useState<number>(WEAPONS[0].ammoMax);
  const [score, setScore] = useState<number>(0);
  const [headshots, setHeadshots] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [announcement, setAnnouncement] = useState<string>('DE_DUST2 BOMB SITE B');
  const [recoilEffect, setRecoilEffect] = useState<boolean>(false);
  const [muzzleFlash, setMuzzleFlash] = useState<boolean>(false);

  // Crosshair Customization
  const [crosshairColor, setCrosshairColor] = useState<string>('#22FF66');

  // Target positions
  const [targets, setTargets] = useState<
    { id: number; x: number; y: number; isHeadshot: boolean; isMoving: boolean }[]
  >([
    { id: 1, x: 25, y: 35, isHeadshot: false, isMoving: false },
    { id: 2, x: 65, y: 55, isHeadshot: true, isMoving: true },
    { id: 3, x: 80, y: 30, isHeadshot: false, isMoving: false },
  ]);

  // Server browser connection state
  const [connectedServer, setConnectedServer] = useState<ServerInfo | null>(null);
  const [killFeed, setKillFeed] = useState<string[]>([
    'pashaBiceps (AK-47) ︻╦╤─ xQc',
    's1mple (AWP) ︻╦╤─ shroud',
    'neo (Deagle) ︻╦╤─ f0rest',
  ]);

  // Handle shooting
  const handleShoot = (targetId?: number, isHeadshotHit = false) => {
    if (selectedWeapon.id !== 'knife' && ammo <= 0) {
      playCSRadioSFX();
      setAnnouncement('* CLICK * OUT OF AMMO! PRESS RELOAD [R]');
      return;
    }

    // Play gun audio
    playGunshotSFX(selectedWeapon.id);

    // Muzzle & Recoil visual trigger
    setRecoilEffect(true);
    setMuzzleFlash(true);
    setTimeout(() => setRecoilEffect(false), 80);
    setTimeout(() => setMuzzleFlash(false), 120);

    if (selectedWeapon.id !== 'knife') {
      setAmmo((a) => Math.max(0, a - 1));
    }

    if (targetId) {
      if (isHeadshotHit) {
        playHeadshotSFX();
        setScore((s) => s + 250);
        setHeadshots((h) => h + 1);
        setCombo((c) => c + 1);
        setAnnouncement('🎯 HEADSHOT! +250 PTS');
      } else {
        setScore((s) => s + 100);
        setCombo((c) => c + 1);
        setAnnouncement('🎯 TARGET HIT! +100 PTS');
      }

      // Relocate target
      setTargets((prev) =>
        prev.map((t) =>
          t.id === targetId
            ? {
                ...t,
                x: Math.floor(Math.random() * 75 + 10),
                y: Math.floor(Math.random() * 60 + 20),
                isHeadshot: Math.random() > 0.5,
              }
            : t
        )
      );
    }
  };

  const handleReload = () => {
    playCSRadioSFX();
    setAmmo(selectedWeapon.ammoMax);
    setAnnouncement('AMMO RELOADED!');
  };

  const radioCommands = [
    { name: 'Fire in the hole!', key: 'Z1', desc: 'Grenade thrown' },
    { name: 'Affirmative / Roger that', key: 'C1', desc: 'Copy that' },
    { name: 'Go go go!', key: 'X1', desc: 'Rush B site' },
    { name: 'Bomb has been planted!', key: 'CS Announcer', desc: '35s to detonation' },
    { name: 'Enemy spotted!', key: 'X3', desc: 'Long A push' },
    { name: 'Sector clear!', key: 'C3', desc: 'Secure area' },
    { name: 'Get out, it\'s gonna blow!', key: 'Z3', desc: 'Fallback' },
    { name: 'Counter-Terrorists Win!', key: 'Match Win', desc: 'Round victory' },
    { name: 'Terrorists Win!', key: 'Match Win', desc: 'Bomb detonated' },
  ];

  return (
    <div className="flex-1 bg-[#1a2118] text-[#9bb882] font-mono p-3 flex flex-col justify-between select-none h-full overflow-hidden">
      {/* CS 1.6 Authentic Valve Yellow Bar Header */}
      <div className="bg-[#2a3626] border border-[#3e4f38] p-2 rounded flex flex-col sm:flex-row items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2">
          <div className="bg-yellow-500/20 p-1.5 rounded border border-yellow-500/40">
            <Crosshair className="w-5 h-5 text-yellow-400 animate-pulse" />
          </div>
          <div>
            <div className="text-sm font-extrabold text-[#e0e8d0] tracking-wider flex items-center gap-2">
              <span>COUNTER-STRIKE 1.6</span>
              <span className="text-[10px] bg-yellow-500/30 text-yellow-300 px-1.5 py-0.5 rounded border border-yellow-500/50">
                v1.6 LAN
              </span>
            </div>
            <div className="text-[10px] text-[#708c56]">PC-04 CYBER CAFE LOCAL SERVER</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto">
          <button
            onClick={() => {
              playClickSFX();
              setActiveTab('arcade');
            }}
            className={`px-2.5 py-1 rounded text-xs font-bold border transition flex items-center gap-1 ${
              activeTab === 'arcade'
                ? 'bg-[#4b5e3f] text-yellow-300 border-yellow-400'
                : 'bg-[#1e261d] text-[#86a070] border-[#313e2e]'
            }`}
          >
            <Target className="w-3.5 h-3.5" /> Target Range
          </button>

          <button
            onClick={() => {
              playClickSFX();
              setActiveTab('server');
            }}
            className={`px-2.5 py-1 rounded text-xs font-bold border transition flex items-center gap-1 ${
              activeTab === 'server'
                ? 'bg-[#4b5e3f] text-yellow-300 border-yellow-400'
                : 'bg-[#1e261d] text-[#86a070] border-[#313e2e]'
            }`}
          >
            <Globe className="w-3.5 h-3.5" /> LAN Servers
          </button>

          <button
            onClick={() => {
              playClickSFX();
              setActiveTab('buymenu');
            }}
            className={`px-2.5 py-1 rounded text-xs font-bold border transition flex items-center gap-1 ${
              activeTab === 'buymenu'
                ? 'bg-[#4b5e3f] text-yellow-300 border-yellow-400'
                : 'bg-[#1e261d] text-[#86a070] border-[#313e2e]'
            }`}
          >
            <ShoppingCart className="w-3.5 h-3.5" /> Arsenal
          </button>

          <button
            onClick={() => {
              playClickSFX();
              setActiveTab('soundboard');
            }}
            className={`px-2.5 py-1 rounded text-xs font-bold border transition flex items-center gap-1 ${
              activeTab === 'soundboard'
                ? 'bg-[#4b5e3f] text-yellow-300 border-yellow-400'
                : 'bg-[#1e261d] text-[#86a070] border-[#313e2e]'
            }`}
          >
            <Radio className="w-3.5 h-3.5" /> Radio
          </button>
        </div>
      </div>

      {/* TAB 1: SHOOTING TARGET RANGE */}
      {activeTab === 'arcade' && (
        <div className="flex-1 flex flex-col justify-between my-2 gap-2">
          {/* Top HUD Stats Bar */}
          <div className="bg-[#242e21] border border-[#3a4a35] p-2 rounded flex items-center justify-between text-xs shrink-0">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1 font-bold text-yellow-400">
                <Trophy className="w-4 h-4" /> SCORE: {score}
              </span>
              <span className="text-[#84a36a]">HEADSHOTS: <strong className="text-white">{headshots}</strong></span>
            </div>

            {/* Weapon & Ammo HUD */}
            <div className="flex items-center gap-3">
              <span className="text-yellow-300 font-bold">{selectedWeapon.name}</span>
              <div className="bg-black/60 px-2.5 py-1 rounded border border-[#485d3f] flex items-center gap-2">
                <span className="text-emerald-400 font-extrabold text-sm">{ammo}</span>
                <span className="text-[#648050]">/ {selectedWeapon.ammoMax}</span>
                <button
                  onClick={handleReload}
                  className="ml-1 text-[10px] bg-[#3a4a35] hover:bg-[#4d6346] text-white px-1.5 py-0.5 rounded"
                >
                  RELOAD [R]
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Target Stage Container */}
          <div
            onClick={() => handleShoot()}
            className={`flex-1 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&auto=format&fit=crop&q=80')] bg-cover bg-center rounded border-2 border-[#485e3e] relative overflow-hidden min-h-[220px] cursor-crosshair ${
              recoilEffect ? 'translate-y-[-4px] scale-[1.01]' : ''
            } transition-transform duration-75`}
          >
            {/* Muzzle Flash Effect */}
            {muzzleFlash && (
              <div className="absolute inset-0 bg-yellow-400/20 pointer-events-none mix-blend-overlay animate-ping" />
            )}

            {/* Crosshairs HUD Center Overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
              <div className="w-8 h-8 border border-dashed border-yellow-400/60 rounded-full flex items-center justify-center">
                <div className="w-1 h-1 bg-yellow-400 rounded-full" />
              </div>
            </div>

            {/* Live Interactive Targets */}
            {targets.map((t) => (
              <div
                key={t.id}
                onClick={(e) => {
                  e.stopPropagation();
                  handleShoot(t.id, t.isHeadshot);
                }}
                style={{ left: `${t.x}%`, top: `${t.y}%` }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group active:scale-90 transition"
              >
                <div className="relative flex flex-col items-center">
                  <span className="text-[9px] bg-red-950/90 text-red-300 font-bold px-1 rounded border border-red-700/80 mb-0.5">
                    {t.isHeadshot ? 'HEAD TARGET' : 'BODY'}
                  </span>
                  <div className="p-1.5 bg-red-600/90 hover:bg-red-500 border-2 border-yellow-400 rounded-full shadow-[0_0_15px_rgba(255,0,0,0.8)]">
                    <Target className="w-6 h-6 text-yellow-300 animate-spin" />
                  </div>
                </div>
              </div>
            ))}

            {/* Bottom Target Announcement Toast */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/80 border border-yellow-500/50 px-4 py-1 rounded text-xs text-yellow-300 font-bold tracking-wider">
              {announcement}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: LAN SERVER BROWSER */}
      {activeTab === 'server' && (
        <div className="flex-1 space-y-3 my-2 overflow-y-auto">
          <div className="bg-[#242e21] border border-[#3a4a35] p-2 rounded flex items-center justify-between text-xs">
            <span className="font-bold text-[#e0e8d0] flex items-center gap-1.5">
              <Users className="w-4 h-4 text-yellow-400" /> PC-04 Cyber Cafe Local LAN Network
            </span>
            <span className="text-[10px] text-[#708c56]">4 Active Games Found</span>
          </div>

          <div className="space-y-2">
            {SERVERS.map((server) => (
              <div
                key={server.id}
                className="bg-[#232c20] hover:bg-[#2d3a29] border border-[#394a34] p-3 rounded flex flex-col sm:flex-row items-center justify-between gap-3 transition"
              >
                <div>
                  <div className="font-bold text-sm text-yellow-300 flex items-center gap-2">
                    <span>{server.name}</span>
                    <span className="text-[10px] bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-800">
                      {server.type}
                    </span>
                  </div>
                  <div className="text-xs text-[#7f9e68] flex items-center gap-3 mt-1 font-mono">
                    <span>Map: <strong>{server.map}</strong></span>
                    <span>Players: <strong>{server.players}</strong></span>
                    <span>Ping: <strong className="text-emerald-400">{server.ping} ms</strong></span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    playCSRadioSFX();
                    setConnectedServer(server);
                  }}
                  className="px-4 py-1.5 bg-[#4b5e3f] hover:bg-[#5b734c] text-yellow-300 font-bold text-xs rounded border border-yellow-400/60 transition shrink-0 active:scale-95"
                >
                  Join Match
                </button>
              </div>
            ))}
          </div>

          {connectedServer && (
            <div className="bg-black/90 border-2 border-yellow-500/60 p-3 rounded space-y-2">
              <div className="text-xs font-bold text-yellow-400 flex items-center justify-between">
                <span>CONNECTED: {connectedServer.name}</span>
                <button
                  onClick={() => setConnectedServer(null)}
                  className="text-[10px] text-red-400 hover:underline"
                >
                  Disconnect
                </button>
              </div>

              <div className="bg-[#151c14] p-2.5 rounded border border-[#2e3b2b] text-[11px] font-mono space-y-1">
                <div className="text-emerald-400 font-bold border-b border-[#2e3b2b] pb-1">
                  SPECTATOR LIVE MATCH FEED:
                </div>
                {killFeed.map((msg, i) => (
                  <div key={i} className="text-[#9bb882]">
                    {msg}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: BUY MENU / ARSENAL */}
      {activeTab === 'buymenu' && (
        <div className="flex-1 my-2 overflow-y-auto space-y-3">
          <div className="text-xs font-bold text-yellow-300 border-b border-[#3a4a35] pb-1">
            SELECT PRIMARY WEAPON FOR TARGET PRACTICE:
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {WEAPONS.map((w) => (
              <div
                key={w.id}
                onClick={() => {
                  playClickSFX();
                  setSelectedWeapon(w);
                  setAmmo(w.ammoMax);
                }}
                className={`p-3 rounded border cursor-pointer transition flex flex-col justify-between ${
                  selectedWeapon.id === w.id
                    ? 'bg-[#3b4a34] border-yellow-400 ring-1 ring-yellow-400'
                    : 'bg-[#232c20] hover:bg-[#2c3829] border-[#394a34]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-yellow-300 flex items-center gap-2">
                    <span className="text-lg">{w.icon}</span> {w.name}
                  </span>
                  <span className="text-[10px] bg-black/60 px-1.5 py-0.5 rounded text-yellow-400 font-bold border border-yellow-500/40">
                    {w.code}
                  </span>
                </div>

                <div className="text-xs text-[#87a36e] mt-2 space-y-1">
                  <div>Damage: <strong className="text-white">{w.damage} HP</strong></div>
                  <div>Magazine: <strong className="text-white">{w.ammoMax} Rds</strong></div>
                  <div>In-game Price: <strong className="text-emerald-400">${w.price}</strong></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: RADIO SOUNDBOARD */}
      {activeTab === 'soundboard' && (
        <div className="flex-1 my-2 overflow-y-auto space-y-2">
          <div className="text-xs text-yellow-300 font-bold mb-2">
            CLASSIC COUNTER-STRIKE 1.6 RADIO CALLOUTS:
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {radioCommands.map((cmd, idx) => (
              <button
                key={idx}
                onClick={() => {
                  playCSRadioSFX();
                  setAnnouncement(`RADIO: "${cmd.name}"`);
                }}
                className="p-2.5 bg-[#232c20] hover:bg-[#2e3b2b] border border-[#394a34] rounded text-left transition group active:scale-95"
              >
                <div className="font-bold text-xs text-yellow-300 group-hover:text-white flex items-center gap-1.5">
                  <Radio className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{cmd.name}</span>
                </div>
                <div className="text-[10px] text-[#6b8754] font-mono mt-0.5">{cmd.key} — {cmd.desc}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Status Bar */}
      <div className="bg-[#242e21] border-t border-[#3a4a35] px-3 py-1 flex items-center justify-between text-[11px] text-[#78965e] shrink-0 font-mono">
        <span>CS 1.6 PC-04 SYSTEM</span>
        <span className="text-yellow-400">VALVe Software 2004</span>
      </div>
    </div>
  );
};
