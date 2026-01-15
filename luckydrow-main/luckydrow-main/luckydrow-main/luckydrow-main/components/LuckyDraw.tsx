
import React, { useState, useEffect, useRef } from 'react';
import { Participant } from '../types';

interface Props {
  participants: Participant[];
}

const LuckyDraw: React.FC<Props> = ({ participants }) => {
  const [isDrawing, setIsDrawing] = useState(false);
  const [allowRepeat, setAllowRepeat] = useState(false);
  const [winners, setWinners] = useState<Participant[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentWinner, setCurrentWinner] = useState<Participant | null>(null);
  
  const drawIntervalRef = useRef<number | null>(null);

  const availableParticipants = allowRepeat 
    ? participants 
    : participants.filter(p => !winners.find(w => w.id === p.id));

  const startDraw = () => {
    if (availableParticipants.length === 0) {
      alert("沒有可抽籤的參與者！");
      return;
    }

    setIsDrawing(true);
    setCurrentWinner(null);
    
    let speed = 50;
    let count = 0;
    const maxCycles = 30;

    const shuffle = () => {
      setCurrentIndex(Math.floor(Math.random() * availableParticipants.length));
      count++;
      
      if (count < maxCycles) {
        drawIntervalRef.current = window.setTimeout(shuffle, speed);
        speed += 10; // Slower and slower
      } else {
        const finalWinner = availableParticipants[Math.floor(Math.random() * availableParticipants.length)];
        setCurrentWinner(finalWinner);
        setWinners(prev => [finalWinner, ...prev]);
        setIsDrawing(false);
      }
    };

    shuffle();
  };

  const clearHistory = () => {
    setWinners([]);
    setCurrentWinner(null);
  };

  useEffect(() => {
    return () => {
      if (drawIntervalRef.current) clearTimeout(drawIntervalRef.current);
    };
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom duration-500">
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 text-center relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
        
        <div className="mb-8">
          <h2 className="text-2xl font-black text-slate-800 uppercase tracking-wider">Lucky Draw</h2>
          <p className="text-slate-400 text-sm mt-1">
            {allowRepeat ? '可重複獲獎' : '不可重複獲獎'} | 剩餘人數：{availableParticipants.length}
          </p>
        </div>

        <div className="h-48 flex items-center justify-center mb-8 bg-slate-50 rounded-2xl relative overflow-hidden group">
          {participants.length === 0 ? (
            <div className="text-slate-300 flex flex-col items-center">
              <i className="fas fa-exclamation-triangle text-4xl mb-2"></i>
              <p>請先匯入名單</p>
            </div>
          ) : isDrawing ? (
            <div className="text-5xl font-bold text-indigo-600 draw-pulse">
              {availableParticipants[currentIndex]?.name}
            </div>
          ) : currentWinner ? (
            <div className="animate-in zoom-in duration-300">
              <p className="text-indigo-500 font-bold text-sm mb-2">恭喜獲獎者！</p>
              <div className="text-6xl font-black text-slate-900 bg-white px-8 py-4 rounded-2xl shadow-lg border-2 border-indigo-100">
                {currentWinner.name}
              </div>
            </div>
          ) : (
            <div className="text-6xl font-black text-slate-200">???</div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <label className="flex items-center gap-3 bg-slate-100 px-4 py-3 rounded-xl cursor-pointer hover:bg-slate-200 transition-colors">
            <input 
              type="checkbox" 
              checked={allowRepeat} 
              onChange={() => setAllowRepeat(!allowRepeat)}
              className="w-5 h-5 rounded text-indigo-600 focus:ring-indigo-500"
            />
            <span className="text-sm font-semibold text-slate-700">允許重複抽獎</span>
          </label>

          <button
            onClick={startDraw}
            disabled={isDrawing || participants.length === 0}
            className={`px-12 py-4 rounded-xl text-lg font-bold text-white shadow-lg transition-all active:scale-95 flex items-center gap-3 ${
              isDrawing || participants.length === 0 
                ? 'bg-slate-300 cursor-not-allowed' 
                : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-200'
            }`}
          >
            {isDrawing ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-random"></i>}
            {isDrawing ? '抽籤中...' : '開始抽籤'}
          </button>
        </div>
      </div>

      {winners.length > 0 && (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <i className="fas fa-history text-indigo-500"></i>
              中獎歷史 ({winners.length})
            </h3>
            <button 
              onClick={clearHistory}
              className="text-xs text-slate-400 hover:text-red-500 transition-colors"
            >
              清除歷史
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {winners.map((winner, idx) => (
              <div key={`${winner.id}-${idx}`} className="bg-slate-50 border border-slate-100 px-4 py-3 rounded-xl animate-in fade-in slide-in-from-top-2 duration-300">
                <span className="block text-[10px] font-bold text-slate-300 mb-1">NO. {winners.length - idx}</span>
                <span className="text-slate-700 font-bold">{winner.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LuckyDraw;
