import React, { useRef, useState, useEffect } from 'react';
import { playClickSFX } from '../services/audioService';
import { Paintbrush, Eraser, Trash2, Download } from 'lucide-react';

export const PaintApp: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState<'brush' | 'eraser'>('brush');
  const [color, setColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(4);

  const colors = [
    '#000000', '#ffffff', '#7f7f7f', '#c3c3c3', '#880015', '#b5e61d',
    '#ed1c24', '#ff7f27', '#fff200', '#22b14c', '#00a2e8', '#3f48cc', '#a349a4'
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fill white background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = tool === 'eraser' ? '#ffffff' : color;
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const handleClear = () => {
    playClickSFX();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const handleDownload = () => {
    playClickSFX();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'paint-drawing.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div className="flex-1 bg-slate-200 text-slate-900 font-sans p-2 flex flex-col justify-between select-none h-full">
      {/* Top Paint Toolbar */}
      <div className="bg-slate-300 p-1.5 border border-slate-400 rounded flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setTool('brush');
              playClickSFX();
            }}
            className={`p-1.5 rounded flex items-center gap-1 text-xs border ${
              tool === 'brush' ? 'bg-blue-600 text-white border-blue-400' : 'bg-slate-200 text-slate-700'
            }`}
            title="Pencil / Brush"
          >
            <Paintbrush className="w-3.5 h-3.5" />
            <span>Brush</span>
          </button>

          <button
            onClick={() => {
              setTool('eraser');
              playClickSFX();
            }}
            className={`p-1.5 rounded flex items-center gap-1 text-xs border ${
              tool === 'eraser' ? 'bg-blue-600 text-white border-blue-400' : 'bg-slate-200 text-slate-700'
            }`}
            title="Eraser"
          >
            <Eraser className="w-3.5 h-3.5" />
            <span>Eraser</span>
          </button>

          <div className="h-5 w-px bg-slate-400 my-auto" />

          {/* Color Palette */}
          <div className="flex items-center gap-1">
            {colors.map((c) => (
              <button
                key={c}
                onClick={() => {
                  setColor(c);
                  setTool('brush');
                  playClickSFX();
                }}
                className={`w-5 h-5 rounded-xs border border-black transition ${
                  color === c && tool === 'brush' ? 'ring-2 ring-blue-500 scale-110' : ''
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleClear}
            className="p-1.5 bg-slate-200 hover:bg-slate-100 border border-slate-400 rounded text-xs flex items-center gap-1"
            title="Clear Canvas"
          >
            <Trash2 className="w-3.5 h-3.5 text-red-600" />
            <span>Clear</span>
          </button>

          <button
            onClick={handleDownload}
            className="p-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded text-xs flex items-center gap-1"
            title="Save PNG Image"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Save</span>
          </button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 bg-slate-400 p-2 border border-slate-500 rounded flex items-center justify-center overflow-auto">
        <canvas
          ref={canvasRef}
          width={500}
          height={320}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          className="bg-white border border-black shadow-lg cursor-crosshair"
        />
      </div>
    </div>
  );
};
