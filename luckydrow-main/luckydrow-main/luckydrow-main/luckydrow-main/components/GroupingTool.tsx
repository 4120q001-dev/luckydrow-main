
import React, { useState } from 'react';
import { Participant, Group } from '../types';
import { generateGroupNames } from '../services/geminiService';

interface Props {
  participants: Participant[];
}

const GroupingTool: React.FC<Props> = ({ participants }) => {
  const [groupSize, setGroupSize] = useState(4);
  const [groups, setGroups] = useState<Group[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [useAI, setUseAI] = useState(true);

  const performGrouping = async () => {
    if (participants.length === 0) {
      alert("請先匯入名單！");
      return;
    }

    setIsGenerating(true);
    
    // Shuffle logic
    const shuffled = [...participants].sort(() => Math.random() - 0.5);
    const numGroups = Math.ceil(shuffled.length / groupSize);
    
    let groupNames: string[] = [];
    if (useAI) {
      groupNames = await generateGroupNames(numGroups);
    } else {
      groupNames = Array.from({ length: numGroups }, (_, i) => `第 ${i + 1} 組`);
    }

    const newGroups: Group[] = [];
    for (let i = 0; i < numGroups; i++) {
      newGroups.push({
        id: `group-${i}`,
        name: groupNames[i] || `第 ${i + 1} 組`,
        members: shuffled.slice(i * groupSize, (i + 1) * groupSize)
      });
    }

    setGroups(newGroups);
    setIsGenerating(false);
  };

  const downloadCSV = () => {
    if (groups.length === 0) return;

    // Create CSV header
    let csvContent = "組別,姓名\n";
    
    // Create rows
    groups.forEach(group => {
      group.members.forEach(member => {
        csvContent += `"${group.name}","${member.name}"\n`;
      });
    });

    // Handle character encoding for Excel (BOM)
    const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `分組結果_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <i className="fas fa-users-viewfinder text-indigo-500"></i>
          自動分組設定
        </h2>
        
        <div className="flex flex-wrap items-end gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-600">每組人數</label>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setGroupSize(Math.max(2, groupSize - 1))}
                className="w-10 h-10 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors"
              >
                <i className="fas fa-minus"></i>
              </button>
              <input 
                type="number" 
                value={groupSize} 
                onChange={(e) => setGroupSize(Math.max(2, parseInt(e.target.value) || 2))}
                className="w-16 h-10 border border-slate-200 rounded-lg text-center font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button 
                onClick={() => setGroupSize(groupSize + 1)}
                className="w-10 h-10 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors"
              >
                <i className="fas fa-plus"></i>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 pb-2">
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={useAI} 
                onChange={() => setUseAI(!useAI)} 
                className="sr-only peer" 
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
              <span className="ml-3 text-sm font-semibold text-slate-600">AI 自動命名組名</span>
            </label>
          </div>

          <div className="flex gap-2">
            <button
              onClick={performGrouping}
              disabled={isGenerating || participants.length === 0}
              className={`px-8 h-12 rounded-xl text-white font-bold transition-all active:scale-95 flex items-center gap-2 ${
                isGenerating || participants.length === 0
                  ? 'bg-slate-300 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-100'
              }`}
            >
              {isGenerating ? <i className="fas fa-sync fa-spin"></i> : <i className="fas fa-magic"></i>}
              {isGenerating ? '生成中...' : '開始分組'}
            </button>

            {groups.length > 0 && (
              <button
                onClick={downloadCSV}
                className="px-6 h-12 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold transition-all active:scale-95 flex items-center gap-2 shadow-lg shadow-green-100"
              >
                <i className="fas fa-download"></i>
                下載 CSV
              </button>
            )}
          </div>
        </div>
      </div>

      {groups.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {groups.map((group, gIdx) => (
            <div 
              key={group.id} 
              className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col transition-all hover:shadow-md animate-in zoom-in duration-300"
              style={{ animationDelay: `${gIdx * 50}ms` }}
            >
              <div className="bg-slate-50 border-b border-slate-100 p-4">
                <h3 className="font-black text-indigo-900 truncate flex items-center justify-between">
                  <span>
                    <span className="text-indigo-400 mr-2"># {gIdx + 1}</span>
                    {group.name}
                  </span>
                  <i className="fas fa-users text-indigo-200 text-xs"></i>
                </h3>
              </div>
              <div className="p-4 flex-1">
                <ul className="space-y-2">
                  {group.members.map((member, mIdx) => (
                    <li 
                      key={member.id} 
                      className="flex items-center gap-3 p-2 rounded-lg bg-indigo-50/30 text-slate-700 border border-transparent hover:border-indigo-100 transition-colors group/item"
                    >
                      <span className="text-xs text-indigo-300 font-mono group-hover/item:text-indigo-500 transition-colors">0{mIdx + 1}</span>
                      <span className="font-medium text-sm">{member.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-2 bg-slate-50 text-[10px] text-slate-400 text-center uppercase tracking-tighter">
                成員總數: {group.members.length}
              </div>
            </div>
          ))}
        </div>
      )}

      {groups.length === 0 && participants.length > 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-slate-300 italic">
          <i className="fas fa-layer-group text-6xl opacity-10 mb-4"></i>
          點擊上方按鈕開始自動分組
        </div>
      )}
    </div>
  );
};

export default GroupingTool;
