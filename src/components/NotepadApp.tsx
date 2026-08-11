import React, { useState, useEffect } from 'react';
import { FileText, Save } from 'lucide-react';
import { playClickSFX } from '../services/audioService';

export const NotepadApp: React.FC = () => {
  const [text, setText] = useState<string>(() => {
    return (
      localStorage.getItem('sunrise_notepad_text') ||
      `SUNRISE CYBER CAFE — PC-04 NOTES\n` +
      `---------------------------------\n` +
      `• Favorite Winamp Tracks: Atif Aslam - Woh Lamhe, KK - Pal, Lucky Ali - O Sanam\n` +
      `• Orkut ID: rahul_2004\n` +
      `• MSN Messenger: cool_rahul_2004@msn.com\n` +
      `• Counter-Strike 1.6 LAN Server: 192.168.1.100:27015\n\n` +
      `Type your personal notes here...`
    );
  });

  const [savedMessage, setSavedMessage] = useState(false);

  useEffect(() => {
    localStorage.setItem('sunrise_notepad_text', text);
  }, [text]);

  const handleManualSave = () => {
    playClickSFX();
    localStorage.setItem('sunrise_notepad_text', text);
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 2000);
  };

  return (
    <div className="flex-1 bg-white text-slate-900 font-mono text-xs flex flex-col h-full select-none">
      {/* Menu Bar */}
      <div className="bg-slate-100 border-b border-slate-300 px-2 py-1 flex items-center justify-between text-slate-700">
        <div className="flex items-center gap-4 text-xs font-sans">
          <span className="font-bold text-blue-800 flex items-center gap-1">
            <FileText className="w-3.5 h-3.5" />
            <span>Notepad</span>
          </span>
          <span className="hover:underline cursor-pointer">File</span>
          <span className="hover:underline cursor-pointer">Edit</span>
          <span className="hover:underline cursor-pointer">Format</span>
          <span className="hover:underline cursor-pointer">View</span>
          <span className="hover:underline cursor-pointer">Help</span>
        </div>

        <button
          onClick={handleManualSave}
          className="px-2 py-0.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-[10px] rounded flex items-center gap-1"
        >
          <Save className="w-3 h-3" />
          <span>{savedMessage ? 'Saved!' : 'Save'}</span>
        </button>
      </div>

      {/* Text Area */}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 p-3 font-mono text-xs text-slate-900 focus:outline-none resize-none leading-relaxed"
      />
    </div>
  );
};
