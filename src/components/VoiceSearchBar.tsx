import React from 'react';
import { Mic, MicOff, Phone, Search, ShieldAlert, Users, Pill, ShoppingBag, X } from 'lucide-react';
import { COPY, DAILY_SERVICES, NATIONAL_HELPLINES, VOICE_EXAMPLES } from '../i18n';
import { ActiveTab, FamilyContact, Language, MedicineItem } from '../types';

interface VoiceSearchBarProps {
  language: Language;
  highContrast: boolean;
  query: string;
  onQueryChange: (val: string) => void;
  isListening: boolean;
  speechSupported: boolean;
  voiceError: string | null;
  onStartVoice: () => void;
  onStopVoice: () => void;
  contacts: FamilyContact[];
  medicines: MedicineItem[];
  onNavigate: (tab: ActiveTab) => void;
}

interface SearchMatch {
  id: string;
  title: string;
  subtitle: string;
  kind: 'contact' | 'medicine' | 'helpline' | 'service' | 'tab';
  phone?: string;
  targetTab: ActiveTab;
}

export const VoiceSearchBar: React.FC<VoiceSearchBarProps> = ({
  language,
  highContrast,
  query,
  onQueryChange,
  isListening,
  speechSupported,
  voiceError,
  onStartVoice,
  onStopVoice,
  contacts,
  medicines,
  onNavigate,
}) => {
  const t = COPY[language];
  const normalized = query.trim().toLowerCase();

  const matches: SearchMatch[] = React.useMemo(() => {
    if (!normalized) return [];
    const results: SearchMatch[] = [];

    // Keyword intents in English & Hindi
    if (
      normalized.includes('emergency') ||
      normalized.includes('sos') ||
      normalized.includes('police') ||
      normalized.includes('ambulance') ||
      normalized.includes('आपात') ||
      normalized.includes('एम्बुलेंस') ||
      normalized.includes('पुलिस')
    ) {
      results.push({
        id: 'intent-emergency',
        title: t.tileEmergencyTitle,
        subtitle: t.tileEmergencyDesc,
        kind: 'tab',
        targetTab: 'emergency',
      });
    }

    if (
      normalized.includes('family') ||
      normalized.includes('help') ||
      normalized.includes('call') ||
      normalized.includes('परिवार') ||
      normalized.includes('मदद') ||
      normalized.includes('सहायता') ||
      normalized.includes('कॉल')
    ) {
      results.push({
        id: 'intent-family',
        title: t.tileFamilyTitle,
        subtitle: t.tileFamilyDesc,
        kind: 'tab',
        targetTab: 'family',
      });
    }

    if (
      normalized.includes('medicine') ||
      normalized.includes('tablet') ||
      normalized.includes('pill') ||
      normalized.includes('दवा') ||
      normalized.includes('गोली')
    ) {
      results.push({
        id: 'intent-medicines',
        title: t.tileMedicinesTitle,
        subtitle: t.tileMedicinesDesc,
        kind: 'tab',
        targetTab: 'medicines',
      });
    }

    // Contacts match
    contacts.forEach((c) => {
      const hay = `${c.nameEn} ${c.nameHi} ${c.relationEn} ${c.relationHi} ${c.phone}`.toLowerCase();
      if (hay.includes(normalized) || normalized.split(/\s+/).some((word) => word.length > 2 && hay.includes(word))) {
        results.push({
          id: `c-${c.id}`,
          title: language === 'hi' ? c.nameHi : c.nameEn,
          subtitle: `${language === 'hi' ? c.relationHi : c.relationEn} · ${c.phone}`,
          kind: 'contact',
          phone: c.phone,
          targetTab: 'family',
        });
      }
    });

    // Medicines match
    medicines.forEach((m) => {
      const hay = `${m.nameEn} ${m.nameHi} ${m.dosageEn} ${m.dosageHi}`.toLowerCase();
      if (hay.includes(normalized) || normalized.split(/\s+/).some((word) => word.length > 2 && hay.includes(word))) {
        results.push({
          id: `m-${m.id}`,
          title: language === 'hi' ? m.nameHi : m.nameEn,
          subtitle: `${m.timeLabel} · ${language === 'hi' ? m.dosageHi : m.dosageEn}`,
          kind: 'medicine',
          targetTab: 'medicines',
        });
      }
    });

    // Helplines match
    NATIONAL_HELPLINES.forEach((h) => {
      const hay = `${h.number} ${h.titleEn} ${h.titleHi} ${h.descEn} ${h.descHi}`.toLowerCase();
      if (hay.includes(normalized) || normalized.split(/\s+/).some((word) => word.length > 2 && hay.includes(word))) {
        results.push({
          id: `h-${h.id}`,
          title: `${language === 'hi' ? h.titleHi : h.titleEn} (${h.number})`,
          subtitle: language === 'hi' ? h.descHi : h.descEn,
          kind: 'helpline',
          phone: h.number,
          targetTab: 'emergency',
        });
      }
    });

    // Daily services match
    DAILY_SERVICES.forEach((s) => {
      const hay = `${s.titleEn} ${s.titleHi} ${s.subtitleEn} ${s.subtitleHi}`.toLowerCase();
      if (hay.includes(normalized) || normalized.split(/\s+/).some((word) => word.length > 2 && hay.includes(word))) {
        results.push({
          id: `s-${s.id}`,
          title: language === 'hi' ? s.titleHi : s.titleEn,
          subtitle: language === 'hi' ? s.subtitleHi : s.subtitleEn,
          kind: 'service',
          targetTab: 'services',
        });
      }
    });

    // Deduplicate by id
    const seen = new Set<string>();
    return results.filter((item) => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  }, [normalized, contacts, medicines, language, t]);

  const cardSurface = highContrast
    ? 'bg-black border-2 border-yellow-400 text-white'
    : 'bg-white border-2 border-slate-300 text-slate-900 shadow-sm';

  const inputSurface = highContrast
    ? 'bg-neutral-900 border-2 border-white text-white placeholder:text-neutral-300'
    : 'bg-slate-50 border-2 border-slate-300 text-slate-900 placeholder:text-slate-600 focus:bg-white focus:border-blue-700';

  const getIcon = (kind: SearchMatch['kind']) => {
    switch (kind) {
      case 'contact':
        return <Users className="w-7 h-7 shrink-0" aria-hidden="true" />;
      case 'medicine':
        return <Pill className="w-7 h-7 shrink-0" aria-hidden="true" />;
      case 'helpline':
        return <ShieldAlert className="w-7 h-7 shrink-0" aria-hidden="true" />;
      case 'service':
        return <ShoppingBag className="w-7 h-7 shrink-0" aria-hidden="true" />;
      default:
        return <Search className="w-7 h-7 shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <section aria-label={t.voiceSearchTitle} className={`rounded-3xl p-5 sm:p-7 ${cardSurface}`}>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">{t.voiceSearchTitle}</h2>
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              className={`min-h-[48px] px-4 py-2 rounded-xl font-bold text-base flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                highContrast
                  ? 'bg-yellow-400 text-black hover:bg-yellow-300'
                  : 'bg-slate-200 text-slate-900 hover:bg-slate-300'
              }`}
            >
              <X className="w-5 h-5" aria-hidden="true" />
              <span>{t.clearSearch}</span>
            </button>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-3 items-stretch">
          <div className="relative flex-1 flex items-center">
            <Search
              className={`w-6 h-6 absolute left-4 pointer-events-none ${
                highContrast ? 'text-yellow-300' : 'text-slate-600'
              }`}
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder={t.voiceSearchPlaceholder}
              aria-label={t.voiceSearchTitle}
              className={`w-full min-h-[64px] pl-13 pr-4 py-3 rounded-2xl text-lg sm:text-xl font-semibold transition-colors ${inputSurface}`}
            />
          </div>

          <button
            type="button"
            onClick={isListening ? onStopVoice : onStartVoice}
            disabled={!speechSupported}
            aria-pressed={isListening}
            className={`min-h-[64px] px-7 py-4 rounded-2xl font-extrabold text-lg sm:text-xl flex items-center justify-center gap-3 transition-transform active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer ${
              !speechSupported
                ? 'bg-slate-300 text-slate-700 cursor-not-allowed'
                : isListening
                ? 'bg-red-700 text-white border-2 border-red-900 shadow-md'
                : highContrast
                ? 'bg-yellow-400 text-black hover:bg-yellow-300 border-2 border-yellow-400'
                : 'bg-blue-700 text-white hover:bg-blue-800 border-2 border-blue-900 shadow-sm'
            }`}
          >
            {isListening ? (
              <>
                <MicOff className="w-7 h-7 shrink-0" aria-hidden="true" />
                <span>{t.listeningNow}</span>
              </>
            ) : (
              <>
                <Mic className="w-7 h-7 shrink-0" aria-hidden="true" />
                <span>{t.tapToSpeak}</span>
              </>
            )}
          </button>
        </div>

        {!speechSupported && (
          <p className={`text-base font-medium ${highContrast ? 'text-yellow-300' : 'text-slate-700'}`}>
            {t.voiceUnsupported}
          </p>
        )}

        {voiceError && (
          <p
            role="alert"
            className={`text-base font-bold p-3 rounded-xl border-2 ${
              highContrast ? 'bg-neutral-900 border-yellow-400 text-yellow-300' : 'bg-amber-50 border-amber-400 text-amber-950'
            }`}
          >
            {voiceError}
          </p>
        )}

        {/* Interactive 1-tap example buttons */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <span className={`text-base font-semibold mr-1 ${highContrast ? 'text-neutral-200' : 'text-slate-700'}`}>
            {t.trySayingLabel}
          </span>
          {VOICE_EXAMPLES[language].map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => onQueryChange(example)}
              className={`min-h-[46px] px-4 py-2 rounded-xl text-base font-bold border-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                highContrast
                  ? 'bg-neutral-900 border-white text-white hover:bg-yellow-400 hover:text-black hover:border-yellow-400'
                  : 'bg-slate-100 border-slate-300 text-slate-900 hover:bg-blue-50 hover:border-blue-700'
              }`}
            >
              {example}
            </button>
          ))}
        </div>

        {/* Live Search Results */}
        {normalized && (
          <div className="pt-4 mt-2 border-t-2 border-slate-200">
            <h3 className="text-lg font-bold mb-3">{t.searchResultsTitle}</h3>
            {matches.length === 0 ? (
              <p className={`text-lg font-medium ${highContrast ? 'text-neutral-200' : 'text-slate-700'}`}>
                {t.noSearchResults}
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {matches.map((item) => (
                  <div
                    key={item.id}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl border-2 ${
                      highContrast ? 'bg-neutral-900 border-yellow-400' : 'bg-slate-50 border-slate-300'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onNavigate(item.targetTab)}
                      className="flex items-start gap-3 text-left flex-1 cursor-pointer min-h-[48px]"
                    >
                      <span className={highContrast ? 'text-yellow-300 mt-0.5' : 'text-blue-700 mt-0.5'}>
                        {getIcon(item.kind)}
                      </span>
                      <div>
                        <div className="text-lg font-bold leading-snug">{item.title}</div>
                        <div className={`text-base ${highContrast ? 'text-neutral-200' : 'text-slate-700'}`}>
                          {item.subtitle}
                        </div>
                      </div>
                    </button>

                    {item.phone && (
                      <a
                        href={`tel:${item.phone.replace(/\s+/g, '')}`}
                        className={`min-h-[52px] px-5 py-2.5 rounded-xl font-bold text-base flex items-center justify-center gap-2 whitespace-nowrap shrink-0 ${
                          highContrast
                            ? 'bg-yellow-400 text-black hover:bg-yellow-300'
                            : 'bg-emerald-700 text-white hover:bg-emerald-800'
                        }`}
                      >
                        <Phone className="w-5 h-5" aria-hidden="true" />
                        <span>{t.callNowBtn}</span>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
