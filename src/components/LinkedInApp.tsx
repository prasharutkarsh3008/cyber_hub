import React, { useState } from 'react';
import { ExternalLink, Copy, Check, Linkedin, MapPin, Award, Code, Sparkles, Briefcase, GraduationCap } from 'lucide-react';
import { playClickSFX } from '../services/audioService';

export const LinkedInApp: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const profileUrl = 'https://www.linkedin.com/in/utkarsh-prashar-7037081a3/';

  const handleCopyLink = () => {
    playClickSFX();
    navigator.clipboard.writeText(profileUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleOpenLinkedIn = () => {
    playClickSFX();
    window.open(profileUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full h-full bg-slate-950 text-slate-100 flex flex-col overflow-y-auto font-sans select-text">
      {/* LinkedIn Header Bar */}
      <div className="bg-[#0a66c2] px-4 py-2.5 flex items-center justify-between shadow-md border-b border-blue-400/30 shrink-0">
        <div className="flex items-center gap-2">
          <div className="bg-white p-1 rounded">
            <Linkedin className="w-5 h-5 text-[#0a66c2]" />
          </div>
          <span className="font-bold text-white text-sm tracking-wide">LinkedIn Professional Network</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleOpenLinkedIn}
            className="px-3 py-1 bg-white text-[#0a66c2] hover:bg-slate-100 rounded-full font-bold text-xs flex items-center gap-1.5 shadow transition cursor-pointer"
          >
            <span>Visit Profile</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Profile Card Container */}
      <div className="p-4 sm:p-6 space-y-4 max-w-2xl mx-auto w-full">
        {/* Banner and Avatar */}
        <div className="relative bg-slate-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          <div className="h-32 sm:h-40 bg-gradient-to-r from-blue-700 via-indigo-800 to-sky-600 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent)]" />
            <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 text-[11px] text-white flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>India 🇮🇳</span>
            </div>
          </div>

          <div className="px-6 pb-6 pt-0 relative">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between -mt-14 sm:-mt-16 gap-4 mb-4">
              <div className="relative">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-slate-900 bg-gradient-to-br from-sky-400 via-blue-600 to-slate-900 flex items-center justify-center text-3xl font-extrabold text-white shadow-xl ring-2 ring-sky-400/50">
                  PU
                </div>
                <div className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-slate-900 shadow-[0_0_8px_#10b981]" title="Active Now" />
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleOpenLinkedIn}
                  className="px-4 py-2 bg-[#0a66c2] hover:bg-blue-600 text-white rounded-full font-bold text-xs flex items-center gap-2 shadow-lg transition active:scale-95 cursor-pointer"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>Connect on LinkedIn</span>
                </button>
                <button
                  onClick={handleCopyLink}
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-full font-semibold text-xs flex items-center gap-1.5 border border-white/10 transition cursor-pointer"
                  title="Copy LinkedIn URL"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied!' : 'Copy Link'}</span>
                </button>
              </div>
            </div>

            {/* Profile Info */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold text-white">Prashar Utkarsh</h1>
                <span className="text-xs bg-sky-500/20 text-sky-300 border border-sky-400/30 px-2 py-0.5 rounded-full font-medium">
                  Verified Engineer
                </span>
              </div>
              <p className="text-sm text-sky-200 font-medium leading-relaxed">
                Full-Stack Software Engineer & Interactive Web Systems Developer
              </p>
              <div className="flex items-center gap-3 text-xs text-slate-400 pt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  India
                </span>
                <span>•</span>
                <span className="text-emerald-400 font-medium">Open to opportunities</span>
              </div>
            </div>
          </div>
        </div>

        {/* Direct Link Banner */}
        <div className="bg-gradient-to-r from-blue-900/50 to-slate-900 border border-blue-500/30 p-4 rounded-xl flex items-center justify-between">
          <div className="space-y-0.5">
            <div className="text-xs font-bold text-sky-300">Official Profile Link</div>
            <div className="text-xs text-slate-300 font-mono break-all">{profileUrl}</div>
          </div>
          <button
            onClick={handleOpenLinkedIn}
            className="shrink-0 px-3 py-1.5 bg-sky-500/20 hover:bg-sky-500/30 text-sky-200 border border-sky-400/40 rounded-lg text-xs font-bold flex items-center gap-1 transition cursor-pointer"
          >
            <span>Open</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* About Section */}
        <div className="bg-slate-900/90 border border-white/10 rounded-xl p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-2 font-bold text-sm text-white">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>About</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Passionate software creator crafting interactive web operating systems, real-time web applications, AI integrations, and high-performance UI engines. Designed and architected this retro Windows OS experience with Web Audio sound synthesis, theme customization, and desktop gadgets.
          </p>
        </div>

        {/* Skills Highlights */}
        <div className="bg-slate-900/90 border border-white/10 rounded-xl p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-2 font-bold text-sm text-white">
            <Code className="w-4 h-4 text-sky-400" />
            <span>Key Technologies & Skills</span>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            {['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Web Audio API', 'Node.js', 'AI Studio', 'UI/UX Craftsmanship'].map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 bg-slate-800 hover:bg-slate-700 border border-white/10 rounded-full text-xs font-medium text-sky-200 transition"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Designer Credits Banner */}
        <div className="text-center py-2 text-xs text-slate-400 border-t border-white/10 pt-4">
          <span>Designed with ❤️ by </span>
          <strong className="text-white">Prashar Utkarsh</strong>
          <span> in </span>
          <strong className="text-amber-300">India 🇮🇳</strong>
        </div>
      </div>
    </div>
  );
};
