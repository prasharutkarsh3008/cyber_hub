import React, { useState, useEffect } from 'react';
import { CafeOrder } from '../types';
import { playClickSFX } from '../services/audioService';
import {
  Monitor,
  Clock,
  Coffee,
  CheckCircle,
  AlertCircle,
  Calculator,
  Plus,
  Receipt,
  Trash2,
  Percent,
} from 'lucide-react';

export const CafeAdmin: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'billing' | 'canteen' | 'calculator'>('billing');

  // Session timer state
  const [sessionSeconds, setSessionSeconds] = useState<number>(0);
  const hourlyRate = 20;

  // Canteen orders state
  const [orders, setOrders] = useState<CafeOrder[]>([
    { id: '1', item: 'Special Masala Chai', price: 10, time: '10:05 AM', status: 'Delivered' },
    { id: '2', item: 'Hot Crispy Samosa (2 pcs)', price: 15, time: '10:12 AM', status: 'Delivered' },
  ]);

  // Calculator State
  const [calcDisplay, setCalcDisplay] = useState<string>('0');
  const [calcHistory, setCalcHistory] = useState<string>('');
  const [prevVal, setPrevVal] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForNewInput, setWaitingForNewInput] = useState<boolean>(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setSessionSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatSessionTime = (totalSecs: number) => {
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`;
  };

  const computerUsageCharge = Math.max(10, Math.ceil((sessionSeconds / 3600) * hourlyRate));
  const snacksTotal = orders.reduce((sum, o) => sum + o.price, 0);
  const totalBill = computerUsageCharge + snacksTotal;

  const handleOrderSnack = (item: string, price: number) => {
    playClickSFX();
    const newOrder: CafeOrder = {
      id: Date.now().toString(),
      item,
      price,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'Preparing',
    };
    setOrders([newOrder, ...orders]);

    setTimeout(() => {
      setOrders((prev) =>
        prev.map((o) => (o.id === newOrder.id ? { ...o, status: 'Delivered' } : o))
      );
    }, 3500);
  };

  // Calculator logic
  const handleDigit = (digit: string) => {
    playClickSFX();
    if (waitingForNewInput || calcDisplay === '0') {
      setCalcDisplay(digit);
      setWaitingForNewInput(false);
    } else {
      setCalcDisplay((prev) => (prev.length < 12 ? prev + digit : prev));
    }
  };

  const handleDot = () => {
    playClickSFX();
    if (waitingForNewInput) {
      setCalcDisplay('0.');
      setWaitingForNewInput(false);
    } else if (!calcDisplay.includes('.')) {
      setCalcDisplay((prev) => prev + '.');
    }
  };

  const handleOp = (op: string) => {
    playClickSFX();
    const current = parseFloat(calcDisplay);
    if (prevVal === null) {
      setPrevVal(current);
    } else if (operation && !waitingForNewInput) {
      const res = calculate(prevVal, current, operation);
      setPrevVal(res);
      setCalcDisplay(String(res));
    }
    setOperation(op);
    setCalcHistory(`${prevVal !== null ? prevVal : current} ${op}`);
    setWaitingForNewInput(true);
  };

  const calculate = (a: number, b: number, op: string): number => {
    switch (op) {
      case '+':
        return a + b;
      case '-':
        return a - b;
      case '×':
        return a * b;
      case '÷':
        return b !== 0 ? Math.round((a / b) * 100) / 100 : 0;
      default:
        return b;
    }
  };

  const handleEquals = () => {
    playClickSFX();
    if (prevVal !== null && operation) {
      const current = parseFloat(calcDisplay);
      const res = calculate(prevVal, current, operation);
      setCalcHistory(`${prevVal} ${operation} ${current} =`);
      setCalcDisplay(String(res));
      setPrevVal(null);
      setOperation(null);
      setWaitingForNewInput(true);
    }
  };

  const handleClear = () => {
    playClickSFX();
    setCalcDisplay('0');
  };

  const handleAllClear = () => {
    playClickSFX();
    setCalcDisplay('0');
    setCalcHistory('');
    setPrevVal(null);
    setOperation(null);
    setWaitingForNewInput(false);
  };

  const handleQuickAdd = (amount: number, label: string) => {
    playClickSFX();
    const current = parseFloat(calcDisplay) || 0;
    const res = current + amount;
    setCalcDisplay(String(res));
    setCalcHistory(`${current} + ${amount} (${label}) =`);
    setWaitingForNewInput(true);
  };

  return (
    <div className="flex-1 bg-slate-900 text-slate-100 font-mono p-4 overflow-y-auto flex flex-col justify-between gap-4 select-none h-full">
      {/* Top Banner: Cyber Cafe PC-04 Header */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 border border-blue-500/40 p-3.5 rounded-lg shadow-lg flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-600 rounded-full text-white shadow-inner shrink-0">
            <Monitor className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[11px] text-blue-300 font-bold tracking-widest uppercase">
              SUNRISE CYBER CAFE — SYSTEM PC-04
            </div>
            <div className="text-lg font-extrabold text-white">Tariff: ₹{hourlyRate}/hour</div>
          </div>
        </div>

        {/* Live Timer & Bill Header */}
        <div className="flex items-center gap-4 bg-black/50 px-4 py-2 rounded-lg border border-blue-400/30 shrink-0">
          <div className="text-center">
            <div className="text-[9px] text-slate-400 flex items-center gap-1 justify-center">
              <Clock className="w-3 h-3 text-emerald-400" />
              <span>SESSION TIME</span>
            </div>
            <div className="text-base font-bold text-emerald-400 tracking-wider">
              {formatSessionTime(sessionSeconds)}
            </div>
          </div>

          <div className="h-6 w-px bg-slate-700" />

          <div className="text-center">
            <div className="text-[9px] text-slate-400">TOTAL BILL</div>
            <div className="text-base font-bold text-yellow-400">₹{totalBill}</div>
          </div>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="flex items-center gap-2 border-b border-slate-700 pb-2">
        <button
          onClick={() => {
            playClickSFX();
            setActiveTab('billing');
          }}
          className={`px-3 py-1.5 rounded-t text-xs font-bold flex items-center gap-1.5 transition ${
            activeTab === 'billing'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <Receipt className="w-4 h-4" />
          <span>Session Billing</span>
        </button>

        <button
          onClick={() => {
            playClickSFX();
            setActiveTab('canteen');
          }}
          className={`px-3 py-1.5 rounded-t text-xs font-bold flex items-center gap-1.5 transition ${
            activeTab === 'canteen'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <Coffee className="w-4 h-4" />
          <span>Canteen Menu ({orders.length})</span>
        </button>

        <button
          onClick={() => {
            playClickSFX();
            setActiveTab('calculator');
          }}
          className={`px-3 py-1.5 rounded-t text-xs font-bold flex items-center gap-1.5 transition ${
            activeTab === 'calculator'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <Calculator className="w-4 h-4 text-yellow-400" />
          <span>Bill Calculator</span>
        </button>
      </div>

      {/* Tab 1: Billing Summary */}
      {activeTab === 'billing' && (
        <div className="flex-1 space-y-4">
          <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-lg space-y-3">
            <div className="font-bold text-sm text-blue-300 border-b border-slate-700 pb-2 flex items-center justify-between">
              <span>PC-04 Session Statement</span>
              <span className="text-xs text-emerald-400">Active User: Guest</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-700/50">
                <span className="text-slate-400">Computer Usage Charge ({formatSessionTime(sessionSeconds)})</span>
                <span className="font-bold text-white">₹{computerUsageCharge}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-700/50">
                <span className="text-slate-400">Canteen Snacks Charge ({orders.length} items)</span>
                <span className="font-bold text-white">₹{snacksTotal}</span>
              </div>
              <div className="flex justify-between py-2 border-t border-slate-600 text-sm font-bold text-yellow-400">
                <span>Grand Total Amount Due</span>
                <span>₹{totalBill}</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/80 border border-slate-700 p-3 rounded-lg">
            <div className="text-xs font-bold text-slate-400 mb-2">Ordered Snacks Details</div>
            <div className="bg-black/50 rounded border border-slate-800 divide-y divide-slate-800 text-xs max-h-36 overflow-y-auto">
              {orders.map((o) => (
                <div key={o.id} className="p-2 flex items-center justify-between">
                  <div>
                    <span className="text-slate-200 font-bold">{o.item}</span>
                    <span className="text-[10px] text-slate-500 ml-2">({o.time})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-400 font-bold">₹{o.price}</span>
                    <span className="text-[10px] text-emerald-400 font-bold px-1.5 py-0.5 bg-emerald-950 rounded border border-emerald-800">
                      {o.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Canteen Snack Ordering */}
      {activeTab === 'canteen' && (
        <div className="flex-1 space-y-4">
          <div className="bg-slate-800/80 border border-slate-700 p-3 rounded-lg space-y-3">
            <div className="font-bold text-yellow-400 text-xs flex items-center justify-between border-b border-slate-700 pb-2">
              <span>Order Refreshments directly to Desk PC-04</span>
              <span className="text-[10px] text-slate-400">Delivered in 2-4 minutes</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              <button
                onClick={() => handleOrderSnack('Special Masala Chai', 10)}
                className="p-2 bg-slate-900 hover:bg-slate-700 border border-slate-700 rounded text-left transition group active:scale-95 touch-manipulation"
              >
                <div className="font-bold text-xs text-white group-hover:text-yellow-300">☕ Masala Chai</div>
                <div className="text-[10px] text-emerald-400 font-bold">₹10</div>
              </button>

              <button
                onClick={() => handleOrderSnack('Hot Crispy Samosa (2 pcs)', 15)}
                className="p-2 bg-slate-900 hover:bg-slate-700 border border-slate-700 rounded text-left transition group active:scale-95 touch-manipulation"
              >
                <div className="font-bold text-xs text-white group-hover:text-yellow-300">🥟 Hot Samosa</div>
                <div className="text-[10px] text-emerald-400 font-bold">₹15</div>
              </button>

              <button
                onClick={() => handleOrderSnack('Masala Maggi Noodles', 25)}
                className="p-2 bg-slate-900 hover:bg-slate-700 border border-slate-700 rounded text-left transition group active:scale-95 touch-manipulation"
              >
                <div className="font-bold text-xs text-white group-hover:text-yellow-300">🍜 Masala Maggi</div>
                <div className="text-[10px] text-emerald-400 font-bold">₹25</div>
              </button>

              <button
                onClick={() => handleOrderSnack('Chilled Cold Coffee', 30)}
                className="p-2 bg-slate-900 hover:bg-slate-700 border border-slate-700 rounded text-left transition group active:scale-95 touch-manipulation"
              >
                <div className="font-bold text-xs text-white group-hover:text-yellow-300">🧋 Cold Coffee</div>
                <div className="text-[10px] text-emerald-400 font-bold">₹30</div>
              </button>

              <button
                onClick={() => handleOrderSnack('Chilled Soft Drink Can', 20)}
                className="p-2 bg-slate-900 hover:bg-slate-700 border border-slate-700 rounded text-left transition group active:scale-95 touch-manipulation"
              >
                <div className="font-bold text-xs text-white group-hover:text-yellow-300">🥤 Cold Drink</div>
                <div className="text-[10px] text-emerald-400 font-bold">₹20</div>
              </button>

              <button
                onClick={() => handleOrderSnack('Grilled Cheese Sandwich', 35)}
                className="p-2 bg-slate-900 hover:bg-slate-700 border border-slate-700 rounded text-left transition group active:scale-95 touch-manipulation"
              >
                <div className="font-bold text-xs text-white group-hover:text-yellow-300">🥪 Cheese Sandwich</div>
                <div className="text-[10px] text-emerald-400 font-bold">₹35</div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Integrated Calculator */}
      {activeTab === 'calculator' && (
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Main Digital Calculator Widget */}
          <div className="md:col-span-2 bg-slate-800/90 border border-slate-700 p-4 rounded-lg flex flex-col gap-3 shadow-2xl max-w-sm mx-auto w-full">
            <div className="text-xs font-bold text-yellow-400 flex items-center justify-between border-b border-slate-700 pb-1">
              <span className="flex items-center gap-1.5">
                <Calculator className="w-4 h-4" /> Cyber Cafe Digital Calculator
              </span>
              <span className="text-[10px] text-slate-400 font-mono">CASIO 2004</span>
            </div>

            {/* LCD Screen Display */}
            <div className="bg-emerald-950/80 border-2 border-emerald-800/80 rounded p-3 text-right font-mono flex flex-col justify-between shadow-inner h-20">
              <div className="text-[10px] text-emerald-400/70 h-4 truncate">
                {calcHistory || 'READY'}
              </div>
              <div className="text-2xl font-bold text-[#22FF66] tracking-wider drop-shadow-[0_0_6px_#22FF66] truncate">
                {calcDisplay}
              </div>
            </div>

            {/* Quick Cyber Cafe Buttons */}
            <div className="grid grid-cols-3 gap-1.5">
              <button
                onClick={() => handleQuickAdd(computerUsageCharge, 'Usage')}
                className="py-1 px-2 bg-blue-900/80 hover:bg-blue-800 border border-blue-700 text-blue-200 text-[10px] font-bold rounded transition active:scale-95"
              >
                + Usage (₹{computerUsageCharge})
              </button>
              <button
                onClick={() => handleQuickAdd(snacksTotal, 'Snacks')}
                className="py-1 px-2 bg-purple-900/80 hover:bg-purple-800 border border-purple-700 text-purple-200 text-[10px] font-bold rounded transition active:scale-95"
              >
                + Snacks (₹{snacksTotal})
              </button>
              <button
                onClick={() => handleQuickAdd(20, '1 Hr')}
                className="py-1 px-2 bg-emerald-900/80 hover:bg-emerald-800 border border-emerald-700 text-emerald-200 text-[10px] font-bold rounded transition active:scale-95"
              >
                + ₹20 (1 Hr)
              </button>
            </div>

            {/* Keypad Grid */}
            <div className="grid grid-cols-4 gap-2 text-sm font-bold">
              <button
                onClick={handleAllClear}
                className="p-3 bg-red-800 hover:bg-red-700 text-white rounded transition active:scale-95"
              >
                AC
              </button>
              <button
                onClick={handleClear}
                className="p-3 bg-amber-800 hover:bg-amber-700 text-white rounded transition active:scale-95"
              >
                C
              </button>
              <button
                onClick={() => handleOp('÷')}
                className="p-3 bg-slate-700 hover:bg-slate-600 text-yellow-400 rounded transition active:scale-95"
              >
                ÷
              </button>
              <button
                onClick={() => handleOp('×')}
                className="p-3 bg-slate-700 hover:bg-slate-600 text-yellow-400 rounded transition active:scale-95"
              >
                ×
              </button>

              <button
                onClick={() => handleDigit('7')}
                className="p-3 bg-slate-900 hover:bg-slate-800 text-white rounded transition active:scale-95"
              >
                7
              </button>
              <button
                onClick={() => handleDigit('8')}
                className="p-3 bg-slate-900 hover:bg-slate-800 text-white rounded transition active:scale-95"
              >
                8
              </button>
              <button
                onClick={() => handleDigit('9')}
                className="p-3 bg-slate-900 hover:bg-slate-800 text-white rounded transition active:scale-95"
              >
                9
              </button>
              <button
                onClick={() => handleOp('-')}
                className="p-3 bg-slate-700 hover:bg-slate-600 text-yellow-400 rounded transition active:scale-95"
              >
                -
              </button>

              <button
                onClick={() => handleDigit('4')}
                className="p-3 bg-slate-900 hover:bg-slate-800 text-white rounded transition active:scale-95"
              >
                4
              </button>
              <button
                onClick={() => handleDigit('5')}
                className="p-3 bg-slate-900 hover:bg-slate-800 text-white rounded transition active:scale-95"
              >
                5
              </button>
              <button
                onClick={() => handleDigit('6')}
                className="p-3 bg-slate-900 hover:bg-slate-800 text-white rounded transition active:scale-95"
              >
                6
              </button>
              <button
                onClick={() => handleOp('+')}
                className="p-3 bg-slate-700 hover:bg-slate-600 text-yellow-400 rounded transition active:scale-95"
              >
                +
              </button>

              <button
                onClick={() => handleDigit('1')}
                className="p-3 bg-slate-900 hover:bg-slate-800 text-white rounded transition active:scale-95"
              >
                1
              </button>
              <button
                onClick={() => handleDigit('2')}
                className="p-3 bg-slate-900 hover:bg-slate-800 text-white rounded transition active:scale-95"
              >
                2
              </button>
              <button
                onClick={() => handleDigit('3')}
                className="p-3 bg-slate-900 hover:bg-slate-800 text-white rounded transition active:scale-95"
              >
                3
              </button>
              <button
                onClick={handleEquals}
                className="p-3 bg-blue-600 hover:bg-blue-500 text-white rounded row-span-2 transition active:scale-95 flex items-center justify-center font-extrabold text-lg"
              >
                =
              </button>

              <button
                onClick={() => handleDigit('0')}
                className="p-3 bg-slate-900 hover:bg-slate-800 text-white rounded col-span-2 transition active:scale-95"
              >
                0
              </button>
              <button
                onClick={handleDot}
                className="p-3 bg-slate-900 hover:bg-slate-800 text-white rounded transition active:scale-95"
              >
                .
              </button>
            </div>
          </div>

          {/* Side Summary Panel */}
          <div className="bg-slate-800/80 border border-slate-700 p-3 rounded-lg flex flex-col justify-between text-xs space-y-3">
            <div>
              <div className="font-bold text-yellow-400 border-b border-slate-700 pb-1 mb-2">
                Quick Calculation Reference
              </div>
              <div className="space-y-1.5 text-slate-300">
                <div>• Hourly Rate: <strong>₹20 / Hr</strong></div>
                <div>• Minimum Usage: <strong>₹10 (30 min)</strong></div>
                <div>• Printout (B&W): <strong>₹5 / page</strong></div>
                <div>• Scanning: <strong>₹10 / page</strong></div>
                <div>• CD Burning: <strong>₹30 / disc</strong></div>
              </div>
            </div>

            <div className="bg-black/40 p-2.5 rounded border border-slate-700">
              <div className="text-[10px] text-slate-400">Current Computed Display</div>
              <div className="text-xl font-bold text-emerald-400 font-mono">₹{calcDisplay}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
