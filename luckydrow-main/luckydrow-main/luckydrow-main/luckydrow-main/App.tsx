
import React, { useState, useCallback } from 'react';
import { Tab, Participant } from './types';
import ParticipantManager from './components/ParticipantManager';
import LuckyDraw from './components/LuckyDraw';
import GroupingTool from './components/GroupingTool';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.LIST);
  const [participants, setParticipants] = useState<Participant[]>([]);

  const handleUpdateParticipants = useCallback((newParticipants: Participant[]) => {
    setParticipants(newParticipants);
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 text-white p-2 rounded-lg">
            <i className="fas fa-users-gear text-xl"></i>
          </div>
          <h1 className="text-xl font-bold text-slate-800">HR Pro Toolbox</h1>
        </div>
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab(Tab.LIST)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === Tab.LIST ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <i className="fas fa-list mr-2"></i> 名單管理
          </button>
          <button
            onClick={() => setActiveTab(Tab.DRAW)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === Tab.DRAW ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <i className="fas fa-trophy mr-2"></i> 獎品抽籤
          </button>
          <button
            onClick={() => setActiveTab(Tab.GROUPS)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === Tab.GROUPS ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <i className="fas fa-layer-group mr-2"></i> 自動分組
          </button>
        </div>
        <div className="hidden md:block">
          <span className="text-slate-400 text-xs">人數：{participants.length}</span>
        </div>
      </nav>

      {/* Content Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-6">
        {activeTab === Tab.LIST && (
          <ParticipantManager 
            participants={participants} 
            onUpdate={handleUpdateParticipants} 
          />
        )}
        
        {activeTab === Tab.DRAW && (
          <LuckyDraw 
            participants={participants} 
          />
        )}

        {activeTab === Tab.GROUPS && (
          <GroupingTool 
            participants={participants} 
          />
        )}
      </main>

      <footer className="py-8 text-center text-slate-400 text-sm border-t border-slate-100 mt-12">
        &copy; {new Date().getFullYear()} HR Pro Toolbox - Powered by Gemini
      </footer>
    </div>
  );
};

export default App;
