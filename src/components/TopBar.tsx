import React from 'react';
import { Home, Pill, ShieldAlert, ShoppingBag, Users } from 'lucide-react';
import { COPY } from '../i18n';
import { ActiveTab, Language } from '../types';

interface TopBarProps {
  language: Language;
  highContrast: boolean;
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  language,
  highContrast,
  activeTab,
  onSelectTab,
}) => {
  const t = COPY[language];

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'home', label: t.navHome },
    { id: 'family', label: t.navFamily },
    { id: 'medicines', label: t.navMedicines },
    { id: 'services', label: t.navServices },
  ];

  return (
    <>
      {/* Desktop & Top Header — strict 3-zone contract */}
      <header
        className={`sticky top-0 z-30 border-b-2 ${
          highContrast
            ? 'bg-black border-white text-white'
            : 'bg-white border-slate-300 text-slate-900'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="text-2xl sm:text-3xl font-extrabold tracking-tight whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.brandName}
          </button>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[44px] px-2 text-lg font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? highContrast
                        ? 'text-yellow-400 underline underline-offset-8 decoration-4'
                        : 'text-blue-700 underline underline-offset-8 decoration-4'
                      : highContrast
                      ? 'text-white hover:text-yellow-300'
                      : 'text-slate-700 hover:text-slate-950 hover:underline underline-offset-8'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (Emergency SOS shortcut) */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onSelectTab('emergency')}
              className={`min-h-[52px] px-5 py-2.5 rounded-2xl font-extrabold text-base sm:text-lg flex items-center gap-2.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === 'emergency'
                  ? highContrast
                    ? 'bg-yellow-400 text-black border-2 border-yellow-400'
                    : 'bg-red-800 text-white border-2 border-red-950'
                  : highContrast
                  ? 'bg-yellow-400 text-black hover:bg-yellow-300'
                  : 'bg-red-700 text-white hover:bg-red-800'
              }`}
            >
              <ShieldAlert className="w-6 h-6 shrink-0" aria-hidden="true" />
              <span>{t.headerEmergencyBtn}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Thumb-Zone Bottom Bar (compact height <= 15% mobile viewport) */}
      <nav
        aria-label="Mobile navigation"
        className={`md:hidden fixed bottom-0 left-0 right-0 z-40 border-t-2 ${
          highContrast
            ? 'bg-black border-white text-white'
            : 'bg-white border-slate-300 text-slate-900'
        }`}
      >
        <div className="grid grid-cols-4 h-16 items-center">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className={`h-full flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
              activeTab === 'home'
                ? highContrast
                  ? 'text-yellow-400 font-extrabold'
                  : 'text-blue-700 font-extrabold'
                : 'font-semibold'
            }`}
          >
            <Home className="w-6 h-6" aria-hidden="true" />
            <span className="text-xs whitespace-nowrap">{t.navHome}</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('family')}
            className={`h-full flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
              activeTab === 'family'
                ? highContrast
                  ? 'text-yellow-400 font-extrabold'
                  : 'text-blue-700 font-extrabold'
                : 'font-semibold'
            }`}
          >
            <Users className="w-6 h-6" aria-hidden="true" />
            <span className="text-xs whitespace-nowrap">{t.navFamily}</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('medicines')}
            className={`h-full flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
              activeTab === 'medicines'
                ? highContrast
                  ? 'text-yellow-400 font-extrabold'
                  : 'text-blue-700 font-extrabold'
                : 'font-semibold'
            }`}
          >
            <Pill className="w-6 h-6" aria-hidden="true" />
            <span className="text-xs whitespace-nowrap">{t.navMedicines}</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('services')}
            className={`h-full flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
              activeTab === 'services'
                ? highContrast
                  ? 'text-yellow-400 font-extrabold'
                  : 'text-blue-700 font-extrabold'
                : 'font-semibold'
            }`}
          >
            <ShoppingBag className="w-6 h-6" aria-hidden="true" />
            <span className="text-xs whitespace-nowrap">{t.navServices}</span>
          </button>
        </div>
      </nav>
    </>
  );
};
