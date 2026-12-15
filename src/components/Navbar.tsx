import React from 'react';
import { Sun, Shield, Cpu, Droplets, Bot, SlidersHorizontal, Moon, Download, LogIn, LogOut, Zap, User } from 'lucide-react';

interface GoogleUser {
  name: string;
  email: string;
  picture?: string;
}

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  onOpenAssessment: () => void;
  onExport: () => void;
  user: GoogleUser | null;
  onLogin: () => void;
  onLogout: () => void;
  dailyTokens: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  darkMode,
  setDarkMode,
  onOpenAssessment,
  onExport,
  user,
  onLogin,
  onLogout,
  dailyTokens,
}) => {
  return (
    <header className="flex items-center justify-between gap-8 px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-30">
      {/* Zone 1: Single text element wordmark */}
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-xl bg-amber-500/10 dark:bg-amber-400/10 flex items-center justify-center text-amber-600 dark:text-amber-400 font-bold border border-amber-500/20">
          <Sun className="w-5 h-5 animate-spin-slow" />
        </div>
        <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0">
          SolAris Hub
        </span>
      </div>

      {/* Zone 2: 4-5 clean single-line text navigation links */}
      <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
            activeTab === 'dashboard'
              ? 'text-amber-600 dark:text-amber-400 font-semibold'
              : 'hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Shield className="w-4 h-4" /> Kit Dashboard
        </button>
        <button
          onClick={() => setActiveTab('solar-mesh')}
          className={`transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
            activeTab === 'solar-mesh'
              ? 'text-amber-600 dark:text-amber-400 font-semibold'
              : 'hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Cpu className="w-4 h-4" /> Solar & 5G Mesh
        </button>
        <button
          onClick={() => setActiveTab('water-snow')}
          className={`transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
            activeTab === 'water-snow'
              ? 'text-amber-600 dark:text-amber-400 font-semibold'
              : 'hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Droplets className="w-4 h-4" /> Water & Snow Lab
        </button>
        <button
          onClick={() => setActiveTab('simulator')}
          className={`transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
            activeTab === 'simulator'
              ? 'text-amber-600 dark:text-amber-400 font-semibold'
              : 'hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" /> Scenario Drill
        </button>
        <button
          onClick={() => setActiveTab('advisor')}
          className={`transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
            activeTab === 'advisor'
              ? 'text-amber-600 dark:text-amber-400 font-semibold'
              : 'hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Bot className="w-4 h-4" /> AI Advisor
        </button>
      </nav>

      {/* Zone 3: 1 primary action / utility cluster */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Daily Token Badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/10 border border-amber-500/30 rounded-lg text-xs font-semibold text-amber-700 dark:text-amber-300" title="Free daily AI tokens remaining">
          <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          <span>{dailyTokens} / 50 Daily Tokens</span>
        </div>

        <button
          onClick={onOpenAssessment}
          className="px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
          title="Retake Personal Assessment"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" /> Retailor Kit
        </button>

        {user ? (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300">
              <User className="w-3.5 h-3.5 text-amber-500" />
              <span className="hidden md:inline">{user.name}</span>
            </div>
            <button
              onClick={onLogout}
              className="p-2 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={onLogin}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-500 rounded-lg shadow-sm transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
          >
            <LogIn className="w-3.5 h-3.5" /> Google Sign In
          </button>
        )}

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );
};
