/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { ConsultationRecord, FuzzyInputs, FuzzyResult } from './types';
import { HAIRSTYLES } from './data/hairstyles';
import { CHAINING_GOAL_MODELS } from './lib/chainingEngine';
import { DEFAULT_INPUTS, runFuzzySystem } from './lib/fuzzyEngine';
import { HomeSection } from './components/HomeSection';
import { ConsultationSection } from './components/ConsultationSection';
import { BackwardSection } from './components/BackwardSection';
import { KnowledgeBaseSection } from './components/KnowledgeBaseSection';
import { HistorySection } from './components/HistorySection';
import { ParallaxBackdrop } from './components/ParallaxBackdrop';

type PageView = 'beranda' | 'forward' | 'backward' | 'aturan' | 'riwayat';
type ThemeMode = 'light' | 'dark';

const HISTORY_STORAGE_KEY = 'rambutpakar_history_v1';
const THEME_STORAGE_KEY = 'rambutpakar_theme_v1';

// Top Bar Contract: tepat 5 tautan navigasi satu baris
const NAV_ITEMS: Array<{ id: PageView; label: string }> = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'forward', label: 'Forward' },
  { id: 'backward', label: 'Backward' },
  { id: 'aturan', label: 'Basis Aturan' },
  { id: 'riwayat', label: 'Riwayat' },
];

function loadInitialHistory(): ConsultationRecord[] {
  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [view, setView] = useState<PageView>('beranda');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [inputs, setInputs] = useState<FuzzyInputs>(DEFAULT_INPUTS);
  const [backwardGoal, setBackwardGoal] = useState<string>(CHAINING_GOAL_MODELS[0]);
  const [history, setHistory] = useState<ConsultationRecord[]>(loadInitialHistory);
  const [theme, setTheme] = useState<ThemeMode>(loadInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Abaikan jika penyimpanan lokal tidak tersedia
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Abaikan jika penyimpanan lokal tidak tersedia
    }
  }, [history]);

  const result = useMemo(() => runFuzzySystem(inputs), [inputs]);

  const navigateTo = (nextView: PageView) => {
    setView(nextView);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTestStyle = (styleId: string) => {
    const style = HAIRSTYLES.find((s) => s.id === styleId);
    if (style && CHAINING_GOAL_MODELS.includes(style.name)) {
      setBackwardGoal(style.name);
    }
    navigateTo('backward');
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSaveToHistory = (fuzzyResult: FuzzyResult) => {
    const topRec = fuzzyResult.recommendations[0];
    if (!topRec) return;
    const record: ConsultationRecord = {
      id: `rec_${Date.now()}`,
      createdAt: new Date().toISOString(),
      inputs: { ...fuzzyResult.inputs, desiredStyleId: '' },
      detectedFaceShape: fuzzyResult.detectedFaceShape,
      faceShapeLabel: fuzzyResult.faceShapeLabel,
      centroid: fuzzyResult.centroid,
      outputCategoryLabel: fuzzyResult.outputCategoryLabel,
      topStyleId: topRec.style.id,
      topStyleName: topRec.style.name,
      topScore: topRec.matchScore,
      activeRuleCount: fuzzyResult.activeRules.length,
    };
    setHistory((prev) => [record, ...prev].slice(0, 50));
  };

  const handleLoadRecord = (savedInputs: FuzzyInputs) => {
    const normalizedOverride =
      savedInputs.faceShapeOverride === ('kotak' as string)
        ? 'persegi'
        : savedInputs.faceShapeOverride === ('hati' as string) ||
          savedInputs.faceShapeOverride === ('diamond' as string)
        ? null
        : savedInputs.faceShapeOverride;
    setInputs({
      ...DEFAULT_INPUTS,
      ...savedInputs,
      desiredStyleId: '',
      faceShapeOverride: normalizedOverride,
    });
    navigateTo('forward');
  };

  const handleDeleteRecord = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearAllHistory = () => {
    setHistory([]);
  };

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-clip bg-white dark:bg-[#04061B] text-[#04061B] dark:text-[#E9ECEF] transition-colors duration-200">
      <ParallaxBackdrop />

      {/* Midnight Ink + Volcanic Ash 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-[#04061B]/95 backdrop-blur-md border-b border-[#FF7100]/30 text-[#E9ECEF]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 lg:gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('beranda')}
            className="font-display text-sm sm:text-lg font-extrabold tracking-[0.06em] uppercase text-[#E9ECEF] hover:text-[#FF7100] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7100]"
          >
            Pakar Gaya Rambut
          </button>

          {/* Zone 2: 5 clean single-line text nav links (shown on lg+ so tablets never overflow) */}
          <nav
            aria-label="Navigasi utama"
            className="hidden lg:flex items-center gap-6 xl:gap-7 text-xs font-semibold tracking-[0.08em] uppercase text-[#E9ECEF]/75"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`py-2 px-2.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#8338EC]/25 text-[#E9ECEF] border-b-2 border-[#FF7100]'
                      : 'hover:text-[#FF7100] hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Theme switch + 1 primary action + mobile trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
              title={theme === 'dark' ? 'Mode terang' : 'Mode gelap'}
              className="p-2 text-[#E9ECEF] hover:text-[#FF7100] hover:bg-white/10 border border-[#E9ECEF]/25 transition-colors cursor-pointer shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('forward')}
              className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-extrabold tracking-[0.04em] text-[#04061B] bg-[#FF7100] hover:bg-[#FB5607] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9ECEF]"
            >
              Mulai Forward
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 text-[#E9ECEF] hover:text-[#FF7100] hover:bg-white/10 border border-[#E9ECEF]/25 transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Menu Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navigasi seluler"
            className="lg:hidden border-t border-[#8338EC]/35 bg-[#090D29] px-4 py-3 space-y-1"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`block w-full text-left px-3 py-2.5 text-xs font-bold tracking-[0.06em] uppercase transition-colors cursor-pointer ${
                  view === item.id
                    ? 'bg-[#FF7100] text-[#04061B]'
                    : 'text-[#E9ECEF]/85 hover:bg-[#8338EC]/25 hover:text-[#E9ECEF]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      {/* Main Content Container */}
      <main
        className={`relative z-10 flex-1 w-full ${
          view === 'beranda'
            ? ''
            : 'max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10'
        }`}
      >
        {view === 'beranda' && (
          <HomeSection
            onStartForward={() => navigateTo('forward')}
            onOpenBackward={() => navigateTo('backward')}
            onOpenRules={() => navigateTo('aturan')}
            onTestStyle={handleTestStyle}
          />
        )}

        {view === 'forward' && (
          <ConsultationSection
            inputs={inputs}
            result={result}
            historyCount={history.length}
            onChangeInputs={setInputs}
            onSaveToHistory={handleSaveToHistory}
            onOpenHistory={() => navigateTo('riwayat')}
            onOpenBackward={() => navigateTo('backward')}
          />
        )}

        {view === 'backward' && (
          <BackwardSection
            inputs={inputs}
            result={result}
            goalModel={backwardGoal}
            onChangeGoalModel={setBackwardGoal}
            onChangeInputs={setInputs}
            onOpenForward={() => navigateTo('forward')}
          />
        )}

        {view === 'aturan' && <KnowledgeBaseSection />}

        {view === 'riwayat' && (
          <HistorySection
            records={history}
            onLoadRecord={handleLoadRecord}
            onDeleteRecord={handleDeleteRecord}
            onClearAll={handleClearAllHistory}
            onStartConsultation={() => navigateTo('forward')}
          />
        )}
      </main>

      {/* Midnight Ink Footer */}
      <footer className="relative z-10 bg-[#04061B] text-[#E9ECEF]/75 border-t border-[#FF7100]/30">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            <span className="font-display font-bold tracking-[0.06em] uppercase text-[#FF7100] mr-2">
              Pakar Gaya Rambut
            </span>
            <span>Sistem Pakar Gaya Rambut Pria · Foto referensi asli dari Pexels</span>
          </div>
          <div className="flex items-center gap-6 font-medium tracking-[0.04em]">
            <button
              type="button"
              onClick={() => navigateTo('forward')}
              className="hover:text-[#FF7100] transition-colors cursor-pointer"
            >
              Forward
            </button>
            <button
              type="button"
              onClick={() => navigateTo('backward')}
              className="hover:text-[#FF7100] transition-colors cursor-pointer"
            >
              Backward
            </button>
            <button
              type="button"
              onClick={() => navigateTo('aturan')}
              className="hover:text-[#FF7100] transition-colors cursor-pointer"
            >
              Basis Aturan
            </button>
            <button
              type="button"
              onClick={() => navigateTo('riwayat')}
              className="hover:text-[#FF7100] transition-colors cursor-pointer tabular-nums"
            >
              Riwayat ({history.length})
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
