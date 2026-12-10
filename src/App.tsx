import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Contrast,
  Languages,
  Phone,
  Pill,
  ShieldAlert,
  ShoppingBag,
  Type,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { EmergencyView } from './components/EmergencyView';
import { FamilyHelpView } from './components/FamilyHelpView';
import { MedicinesView } from './components/MedicinesView';
import { ServicesView } from './components/ServicesView';
import { TopBar } from './components/TopBar';
import { VoiceSearchBar } from './components/VoiceSearchBar';
import { useSpeech } from './hooks/useSpeech';
import { COPY, DEFAULT_FAMILY_CONTACTS, DEFAULT_MEDICINES } from './i18n';
import {
  ActiveTab,
  FamilyContact,
  HelpRequestLog,
  Language,
  MedicineItem,
  TextScale,
} from './types';

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() => loadStorage('sahayak_lang', 'en'));
  const [textScale, setTextScale] = useState<TextScale>(() => loadStorage('sahayak_scale', 'normal'));
  const [highContrast, setHighContrast] = useState<boolean>(() => loadStorage('sahayak_contrast', false));
  const [userName, setUserName] = useState<string>(() => loadStorage('sahayak_username', ''));
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState('');

  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [searchQuery, setSearchQuery] = useState('');

  const [contacts, setContacts] = useState<FamilyContact[]>(() =>
    loadStorage('sahayak_contacts', DEFAULT_FAMILY_CONTACTS)
  );
  const [medicines, setMedicines] = useState<MedicineItem[]>(() =>
    loadStorage('sahayak_medicines', DEFAULT_MEDICINES)
  );
  const [helpLogs, setHelpLogs] = useState<HelpRequestLog[]>(() =>
    loadStorage('sahayak_help_logs', [])
  );

  const {
    isListening,
    isSpeaking,
    speechSupported,
    voiceError,
    startListening,
    stopListening,
    speakText,
    stopSpeaking,
  } = useSpeech(language);

  useEffect(() => {
    localStorage.setItem('sahayak_lang', JSON.stringify(language));
    document.documentElement.lang = language === 'hi' ? 'hi' : 'en';
  }, [language]);

  useEffect(() => {
    localStorage.setItem('sahayak_scale', JSON.stringify(textScale));
    document.documentElement.style.fontSize = textScale === 'large' ? '20px' : '17px';
  }, [textScale]);

  useEffect(() => {
    localStorage.setItem('sahayak_contrast', JSON.stringify(highContrast));
    if (highContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
  }, [highContrast]);

  useEffect(() => {
    localStorage.setItem('sahayak_username', JSON.stringify(userName));
  }, [userName]);

  useEffect(() => {
    localStorage.setItem('sahayak_contacts', JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    localStorage.setItem('sahayak_medicines', JSON.stringify(medicines));
  }, [medicines]);

  useEffect(() => {
    localStorage.setItem('sahayak_help_logs', JSON.stringify(helpLogs));
  }, [helpLogs]);

  const t = COPY[language];
  const primaryContact = contacts.find((c) => c.isPrimaryEmergency) || contacts[0];
  const medicinesTakenCount = medicines.filter((m) => m.takenToday).length;

  const handleNavigate = (tab: ActiveTab) => {
    stopSpeaking();
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartVoice = () => {
    startListening((transcript) => {
      setSearchQuery(transcript);
    });
  };

  const handleAddContact = (newContact: Omit<FamilyContact, 'id'>) => {
    setContacts((prev) => [
      ...prev,
      {
        ...newContact,
        id: `fam-${Date.now()}`,
      },
    ]);
  };

  const handleSetPrimaryEmergency = (id: string) => {
    setContacts((prev) =>
      prev.map((c) => ({
        ...c,
        isPrimaryEmergency: c.id === id,
      }))
    );
  };

  const handleLogHelpRequest = (log: Omit<HelpRequestLog, 'id' | 'createdAt'>) => {
    const timeStr = new Date().toLocaleTimeString(language === 'hi' ? 'hi-IN' : 'en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    });
    setHelpLogs((prev) => [
      {
        ...log,
        id: `log-${Date.now()}`,
        createdAt: timeStr,
      },
      ...prev.slice(0, 9),
    ]);
  };

  const handleToggleMedicine = (id: string) => {
    setMedicines((prev) =>
      prev.map((m) => (m.id === id ? { ...m, takenToday: !m.takenToday } : m))
    );
  };

  const handleAddMedicine = (item: Omit<MedicineItem, 'id' | 'takenToday'>) => {
    setMedicines((prev) => [
      ...prev,
      {
        ...item,
        id: `med-${Date.now()}`,
        takenToday: false,
      },
    ]);
  };

  const handleSaveUserName = (e: React.FormEvent) => {
    e.preventDefault();
    setUserName(draftName.trim());
    setEditingName(false);
  };

  const pageShellClass = highContrast
    ? 'min-h-screen bg-black text-white pb-24 md:pb-12'
    : 'min-h-screen bg-slate-50 text-slate-900 pb-24 md:pb-12';

  const toolbarSurface = highContrast
    ? 'bg-neutral-950 border-2 border-white text-white'
    : 'bg-white border-2 border-slate-300 text-slate-900 shadow-sm';

  return (
    <div className={pageShellClass}>
      <TopBar
        language={language}
        highContrast={highContrast}
        activeTab={activeTab}
        onSelectTab={handleNavigate}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-8">
        {/* Accessibility & Language Control Toolbar (placed in Hero workspace, keeping header clean) */}
        <section
          aria-label="Language and display settings"
          className={`rounded-3xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 ${toolbarSurface}`}
        >
          {/* Language Option: Hindi & English */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-base font-bold flex items-center gap-1.5 mr-1">
              <Languages className="w-5 h-5" aria-hidden="true" />
              <span>{t.languageLabel}:</span>
            </span>
            <div className="inline-flex rounded-xl p-1 border-2 border-slate-300 bg-slate-100 dark:bg-neutral-900">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
                className={`min-h-[44px] px-4 py-1.5 rounded-lg font-extrabold text-base whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  language === 'en'
                    ? highContrast
                      ? 'bg-yellow-400 text-black'
                      : 'bg-blue-700 text-white'
                    : highContrast
                    ? 'text-white hover:bg-neutral-800'
                    : 'text-slate-800 hover:bg-slate-200'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('hi')}
                aria-pressed={language === 'hi'}
                className={`min-h-[44px] px-4 py-1.5 rounded-lg font-extrabold text-base whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  language === 'hi'
                    ? highContrast
                      ? 'bg-yellow-400 text-black'
                      : 'bg-blue-700 text-white'
                    : highContrast
                    ? 'text-white hover:bg-neutral-800'
                    : 'text-slate-800 hover:bg-slate-200'
                }`}
              >
                हिन्दी
              </button>
            </div>
          </div>

          {/* Text Size + Contrast + Audio Read-Aloud */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setTextScale((prev) => (prev === 'normal' ? 'large' : 'normal'))}
              aria-pressed={textScale === 'large'}
              className={`min-h-[48px] px-4 py-2 rounded-xl font-bold text-base border-2 flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
                textScale === 'large'
                  ? highContrast
                    ? 'bg-yellow-400 text-black border-yellow-400'
                    : 'bg-slate-900 text-white border-slate-900'
                  : highContrast
                  ? 'bg-neutral-900 text-white border-white'
                  : 'bg-slate-50 text-slate-900 border-slate-300 hover:bg-slate-100'
              }`}
            >
              <Type className="w-5 h-5" aria-hidden="true" />
              <span>{textScale === 'large' ? t.textLarge : t.textNormal}</span>
            </button>

            <button
              type="button"
              onClick={() => setHighContrast((prev) => !prev)}
              aria-pressed={highContrast}
              className={`min-h-[48px] px-4 py-2 rounded-xl font-bold text-base border-2 flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
                highContrast
                  ? 'bg-yellow-400 text-black border-yellow-400'
                  : 'bg-slate-50 text-slate-900 border-slate-300 hover:bg-slate-100'
              }`}
            >
              <Contrast className="w-5 h-5" aria-hidden="true" />
              <span>{highContrast ? t.contrastHigh : t.contrastStandard}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (isSpeaking) {
                  stopSpeaking();
                } else {
                  speakText(`${t.heroTitle}. ${t.heroSubtitle}`);
                }
              }}
              className={`min-h-[48px] px-4 py-2 rounded-xl font-bold text-base border-2 flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
                isSpeaking
                  ? 'bg-red-700 text-white border-red-900'
                  : highContrast
                  ? 'bg-neutral-900 text-white border-white hover:bg-yellow-400 hover:text-black'
                  : 'bg-slate-50 text-slate-900 border-slate-300 hover:bg-slate-100'
              }`}
            >
              {isSpeaking ? (
                <VolumeX className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Volume2 className="w-5 h-5" aria-hidden="true" />
              )}
              <span>{isSpeaking ? t.stopReading : t.readAloud}</span>
            </button>
          </div>
        </section>

        {activeTab === 'home' && (
          <div className="space-y-8">
            {/* Hero Greeting + Zero-Registration Info */}
            <section className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <p className={`text-xl font-bold ${highContrast ? 'text-yellow-400' : 'text-blue-800'}`}>
                  {t.greetingPrefix}
                  {userName ? `, ${userName}` : ''}
                </p>

                {!editingName ? (
                  <button
                    type="button"
                    onClick={() => {
                      setDraftName(userName);
                      setEditingName(true);
                    }}
                    className={`min-h-[40px] px-3 py-1 rounded-xl text-sm font-bold border-2 cursor-pointer ${
                      highContrast
                        ? 'border-white text-white hover:bg-yellow-400 hover:text-black'
                        : 'border-slate-300 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {t.editNameBtn}
                  </button>
                ) : (
                  <form onSubmit={handleSaveUserName} className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={draftName}
                      onChange={(e) => setDraftName(e.target.value)}
                      placeholder={t.yourNamePlaceholder}
                      aria-label={t.yourNamePlaceholder}
                      className={`min-h-[44px] px-3 rounded-xl border-2 text-base font-semibold ${
                        highContrast
                          ? 'bg-neutral-900 border-white text-white'
                          : 'bg-white border-slate-400 text-slate-900'
                      }`}
                    />
                    <button
                      type="submit"
                      className={`min-h-[44px] px-4 rounded-xl font-bold text-base cursor-pointer ${
                        highContrast ? 'bg-yellow-400 text-black' : 'bg-blue-700 text-white'
                      }`}
                    >
                      {t.saveNameBtn}
                    </button>
                  </form>
                )}
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-balance max-w-4xl leading-tight">
                {t.heroTitle}
              </h1>
              <p className={`text-lg sm:text-xl max-w-3xl leading-relaxed ${highContrast ? 'text-neutral-200' : 'text-slate-700'}`}>
                {t.heroSubtitle}
              </p>
              <p className={`text-base font-semibold ${highContrast ? 'text-yellow-300' : 'text-slate-600'}`}>
                {t.noSignupNote}
              </p>
            </section>

            {/* Voice Search Bar */}
            <VoiceSearchBar
              language={language}
              highContrast={highContrast}
              query={searchQuery}
              onQueryChange={setSearchQuery}
              isListening={isListening}
              speechSupported={speechSupported}
              voiceError={voiceError}
              onStartVoice={handleStartVoice}
              onStopVoice={stopListening}
              contacts={contacts}
              medicines={medicines}
              onNavigate={handleNavigate}
            />

            {/* 4 Giant Simple Navigation Tiles */}
            <section aria-labelledby="quick-actions-heading" className="space-y-4">
              <h2 id="quick-actions-heading" className="text-2xl sm:text-3xl font-extrabold">
                {t.quickActionsHeading}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Tile 1: Family Member Assistance */}
                <button
                  type="button"
                  onClick={() => handleNavigate('family')}
                  className={`min-h-[168px] p-7 rounded-3xl border-2 text-left flex flex-col justify-between gap-4 transition-transform active:scale-[0.99] cursor-pointer ${
                    highContrast
                      ? 'bg-neutral-950 border-white text-white hover:border-yellow-400'
                      : 'bg-white border-slate-300 text-slate-900 hover:border-blue-700 shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${
                        highContrast ? 'bg-yellow-400 text-black' : 'bg-blue-700 text-white'
                      }`}
                    >
                      <Users className="w-9 h-9" aria-hidden="true" />
                    </div>
                    <ArrowRight className="w-7 h-7 shrink-0 mt-1" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold">{t.tileFamilyTitle}</h3>
                    <p className={`mt-1.5 text-lg ${highContrast ? 'text-neutral-200' : 'text-slate-700'}`}>
                      {t.tileFamilyDesc}
                    </p>
                  </div>
                </button>

                {/* Tile 2: Today's Medicines */}
                <button
                  type="button"
                  onClick={() => handleNavigate('medicines')}
                  className={`min-h-[168px] p-7 rounded-3xl border-2 text-left flex flex-col justify-between gap-4 transition-transform active:scale-[0.99] cursor-pointer ${
                    highContrast
                      ? 'bg-neutral-950 border-white text-white hover:border-yellow-400'
                      : 'bg-white border-slate-300 text-slate-900 hover:border-teal-700 shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${
                        highContrast ? 'bg-yellow-400 text-black' : 'bg-teal-700 text-white'
                      }`}
                    >
                      <Pill className="w-9 h-9" aria-hidden="true" />
                    </div>
                    <span className="text-lg font-extrabold tabular-nums">
                      {medicinesTakenCount}/{medicines.length}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold">{t.tileMedicinesTitle}</h3>
                    <p className={`mt-1.5 text-lg ${highContrast ? 'text-neutral-200' : 'text-slate-700'}`}>
                      {t.tileMedicinesDesc}
                    </p>
                  </div>
                </button>

                {/* Tile 3: Bills, Groceries & Doctor */}
                <button
                  type="button"
                  onClick={() => handleNavigate('services')}
                  className={`min-h-[168px] p-7 rounded-3xl border-2 text-left flex flex-col justify-between gap-4 transition-transform active:scale-[0.99] cursor-pointer ${
                    highContrast
                      ? 'bg-neutral-950 border-white text-white hover:border-yellow-400'
                      : 'bg-white border-slate-300 text-slate-900 hover:border-amber-700 shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${
                        highContrast ? 'bg-yellow-400 text-black' : 'bg-amber-700 text-white'
                      }`}
                    >
                      <ShoppingBag className="w-9 h-9" aria-hidden="true" />
                    </div>
                    <ArrowRight className="w-7 h-7 shrink-0 mt-1" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold">{t.tileServicesTitle}</h3>
                    <p className={`mt-1.5 text-lg ${highContrast ? 'text-neutral-200' : 'text-slate-700'}`}>
                      {t.tileServicesDesc}
                    </p>
                  </div>
                </button>

                {/* Tile 4: Emergency Contacts */}
                <button
                  type="button"
                  onClick={() => handleNavigate('emergency')}
                  className={`min-h-[168px] p-7 rounded-3xl border-2 text-left flex flex-col justify-between gap-4 transition-transform active:scale-[0.99] cursor-pointer ${
                    highContrast
                      ? 'bg-neutral-950 border-yellow-400 text-white hover:bg-neutral-900'
                      : 'bg-red-50 border-red-400 text-slate-900 hover:border-red-700 shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${
                        highContrast ? 'bg-yellow-400 text-black' : 'bg-red-700 text-white'
                      }`}
                    >
                      <ShieldAlert className="w-9 h-9" aria-hidden="true" />
                    </div>
                    <span className={`text-xl font-extrabold tabular-nums ${highContrast ? 'text-yellow-400' : 'text-red-800'}`}>
                      112 · 108
                    </span>
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold">{t.tileEmergencyTitle}</h3>
                    <p className={`mt-1.5 text-lg ${highContrast ? 'text-neutral-200' : 'text-slate-800'}`}>
                      {t.tileEmergencyDesc}
                    </p>
                  </div>
                </button>
              </div>
            </section>

            {/* Always-Visible 1-Tap Emergency & Family Shortcuts */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
              <div
                className={`rounded-3xl p-6 sm:p-7 border-2 flex flex-col justify-between gap-5 ${
                  highContrast
                    ? 'bg-neutral-950 border-yellow-400 text-white'
                    : 'bg-red-50 border-red-300 text-slate-900'
                }`}
              >
                <div className="space-y-2">
                  <h2 className="text-2xl font-extrabold">{t.emergencyShortcutBannerTitle}</h2>
                  <p className={`text-lg ${highContrast ? 'text-neutral-200' : 'text-slate-800'}`}>
                    {t.emergencyShortcutBannerDesc}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="tel:112"
                    className={`min-h-[60px] px-6 py-3 rounded-2xl font-extrabold text-lg flex items-center gap-2.5 ${
                      highContrast
                        ? 'bg-yellow-400 text-black hover:bg-yellow-300'
                        : 'bg-red-700 text-white hover:bg-red-800'
                    }`}
                  >
                    <Phone className="w-6 h-6" aria-hidden="true" />
                    <span>{t.callNowBtn} · 112</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleNavigate('emergency')}
                    className={`min-h-[60px] px-6 py-3 rounded-2xl font-bold text-lg border-2 cursor-pointer ${
                      highContrast
                        ? 'bg-black border-white text-white hover:bg-neutral-800'
                        : 'bg-white border-red-700 text-red-900 hover:bg-red-100'
                    }`}
                  >
                    {t.emergencyShortcutCallBtn}
                  </button>
                </div>
              </div>

              <div
                className={`rounded-3xl p-6 sm:p-7 border-2 flex flex-col justify-between gap-5 ${
                  highContrast
                    ? 'bg-neutral-950 border-white text-white'
                    : 'bg-white border-slate-300 text-slate-900 shadow-sm'
                }`}
              >
                <div className="space-y-2">
                  <h2 className="text-2xl font-extrabold">{t.familyShortcutTitle}</h2>
                  <p className={`text-lg ${highContrast ? 'text-neutral-200' : 'text-slate-700'}`}>
                    {t.familyShortcutDesc}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {primaryContact && (
                    <a
                      href={`tel:${primaryContact.phone.replace(/\s+/g, '')}`}
                      className={`min-h-[60px] px-6 py-3 rounded-2xl font-extrabold text-lg flex items-center gap-2.5 ${
                        highContrast
                          ? 'bg-yellow-400 text-black hover:bg-yellow-300'
                          : 'bg-emerald-700 text-white hover:bg-emerald-800'
                      }`}
                    >
                      <Phone className="w-6 h-6" aria-hidden="true" />
                      <span>
                        {language === 'hi' ? primaryContact.nameHi : primaryContact.nameEn}
                      </span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => handleNavigate('family')}
                    className={`min-h-[60px] px-6 py-3 rounded-2xl font-bold text-lg border-2 cursor-pointer ${
                      highContrast
                        ? 'bg-black border-white text-white hover:bg-neutral-800'
                        : 'bg-blue-700 text-white border-blue-800 hover:bg-blue-800'
                    }`}
                  >
                    {t.familyShortcutBtn}
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'family' && (
          <FamilyHelpView
            language={language}
            highContrast={highContrast}
            contacts={contacts}
            helpLogs={helpLogs}
            onAddContact={handleAddContact}
            onSetPrimaryEmergency={handleSetPrimaryEmergency}
            onLogHelpRequest={handleLogHelpRequest}
            onBack={() => handleNavigate('home')}
            onSpeak={speakText}
          />
        )}

        {activeTab === 'medicines' && (
          <MedicinesView
            language={language}
            highContrast={highContrast}
            medicines={medicines}
            onToggleTaken={handleToggleMedicine}
            onAddMedicine={handleAddMedicine}
            onBack={() => handleNavigate('home')}
            onSpeak={speakText}
          />
        )}

        {activeTab === 'services' && (
          <ServicesView
            language={language}
            highContrast={highContrast}
            contacts={contacts}
            onAskFamily={() => handleNavigate('family')}
            onBack={() => handleNavigate('home')}
            onSpeak={speakText}
          />
        )}

        {activeTab === 'emergency' && (
          <EmergencyView
            language={language}
            highContrast={highContrast}
            contacts={contacts}
            onBack={() => handleNavigate('home')}
            onSpeak={speakText}
          />
        )}
      </main>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-slate-300 text-base font-medium opacity-80">
        <p>{t.noSignupNote}</p>
      </footer>
    </div>
  );
}
