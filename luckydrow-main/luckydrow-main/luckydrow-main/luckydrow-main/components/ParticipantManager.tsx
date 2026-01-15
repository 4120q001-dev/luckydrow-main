
import React, { useState, useMemo } from 'react';
import { Participant } from '../types';

interface Props {
  participants: Participant[];
  onUpdate: (participants: Participant[]) => void;
}

const DUMMY_NAMES = [
  "王小明", "李美玲", "張廷翰", "林宜君", "陳俊男", 
  "黃雅婷", "王小明", "周杰倫", "林俊傑", "蔡依林", 
  "陳俊男", "張廷翰", "吳宗憲", "陶晶瑩", "蕭敬騰", 
  "田馥甄", "盧廣仲", "魏如萱", "李美玲", "方大同"
];

const ParticipantManager: React.FC<Props> = ({ participants, onUpdate }) => {
  const [inputText, setInputText] = useState(participants.map(p => p.name).join('\n'));

  // Calculate duplicates for UI highlighting
  const duplicateNames = useMemo(() => {
    const counts: Record<string, number> = {};
    participants.forEach(p => {
      counts[p.name] = (counts[p.name] || 0) + 1;
    });
    return Object.keys(counts).filter(name => counts[name] > 1);
  }, [participants]);

  const handlePasteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputText(e.target.value);
  };

  const syncParticipants = (text: string) => {
    const names = text.split(/[\n,]/).map(n => n.trim()).filter(n => n !== "");
    const newParticipants: Participant[] = names.map((name, index) => ({
      id: `${Date.now()}-${index}-${Math.random()}`,
      name
    }));
    onUpdate(newParticipants);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setInputText(content);
      syncParticipants(content);
    };
    reader.readAsText(file);
  };

  const loadDummyData = () => {
    const text = DUMMY_NAMES.join('\n');
    setInputText(text);
    syncParticipants(text);
  };

  const removeDuplicates = () => {
    const seen = new Set<string>();
    const uniqueParticipants = participants.filter(p => {
      if (seen.has(p.name)) return false;
      seen.add(p.name);
      return true;
    });
    onUpdate(uniqueParticipants);
    setInputText(uniqueParticipants.map(p => p.name).join('\n'));
  };

  const applyChanges = () => {
    syncParticipants(inputText);
  };

  const clearAll = () => {
    setInputText('');
    onUpdate([]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in duration-500">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-slate-800">匯入名單</h2>
          <div className="flex gap-2">
            <button 
              onClick={loadDummyData}
              className="bg-amber-50 hover:bg-amber-100 text-amber-700 px-3 py-1.5 rounded-lg text-sm border border-amber-200 transition-colors"
            >
              <i className="fas fa-vial mr-2"></i> 模擬名單
            </button>
            <label className="cursor-pointer bg-slate-50 hover:bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-sm border border-slate-200 transition-colors">
              <i className="fas fa-file-csv mr-2"></i> CSV 檔案
              <input type="file" accept=".csv,.txt" className="hidden" onChange={handleFileUpload} />
            </label>
            <button 
              onClick={clearAll}
              className="text-red-500 hover:text-red-600 text-sm px-2"
            >
              清除
            </button>
          </div>
        </div>
        
        <textarea
          value={inputText}
          onChange={handlePasteChange}
          placeholder="請輸入姓名，每一行一個姓名，或使用逗號分隔..."
          className="w-full h-80 p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none text-slate-700 resize-none font-mono text-sm"
        />
        
        <button
          onClick={applyChanges}
          className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-all shadow-md active:scale-95"
        >
          儲存並更新名單
        </button>
      </div>

      <div className="bg-slate-100/50 p-6 rounded-2xl border border-dashed border-slate-300 overflow-hidden flex flex-col">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-800 flex items-center justify-between">
            <span>目前名單 ({participants.length})</span>
            <div className="flex gap-2">
              {duplicateNames.length > 0 && (
                <button 
                  onClick={removeDuplicates}
                  className="bg-red-500 hover:bg-red-600 text-white text-[10px] px-2 py-1 rounded-md font-bold animate-pulse"
                >
                  <i className="fas fa-user-minus mr-1"></i> 移除重複姓名
                </button>
              )}
              {participants.length > 0 && <i className="fas fa-check-circle text-green-500"></i>}
            </div>
          </h2>
          {duplicateNames.length > 0 && (
            <p className="text-red-500 text-xs mt-1 font-medium italic">
              偵測到 {duplicateNames.length} 個重複的姓名，已在下方標記。
            </p>
          )}
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {participants.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-3">
              <i className="fas fa-users text-4xl opacity-20"></i>
              <p>尚無參與者</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {participants.map((p, i) => {
                const isDuplicate = duplicateNames.includes(p.name);
                return (
                  <div 
                    key={p.id} 
                    className={`px-3 py-2 rounded-lg border text-sm flex items-center gap-2 relative transition-all ${
                      isDuplicate 
                        ? 'bg-red-50 border-red-300 text-red-700' 
                        : 'bg-white border-slate-200 text-slate-600'
                    }`}
                  >
                    <span className={`text-[10px] w-5 h-5 flex items-center justify-center rounded-full shrink-0 ${
                      isDuplicate ? 'bg-red-200 text-red-600' : 'bg-slate-100 text-slate-400'
                    }`}>{i + 1}</span>
                    <span className="truncate">{p.name}</span>
                    {isDuplicate && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] px-1 rounded-sm leading-tight">
                        重複
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ParticipantManager;
