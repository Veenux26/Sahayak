import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, MessageSquare, Phone, ShieldAlert, Volume2 } from 'lucide-react';
import { COPY, NATIONAL_HELPLINES } from '../i18n';
import { FamilyContact, Language } from '../types';

interface EmergencyViewProps {
  language: Language;
  highContrast: boolean;
  contacts: FamilyContact[];
  onBack: () => void;
  onSpeak: (text: string) => void;
}

export const EmergencyView: React.FC<EmergencyViewProps> = ({
  language,
  highContrast,
  contacts,
  onBack,
  onSpeak,
}) => {
  const t = COPY[language];
  const [sosActivated, setSosActivated] = useState(false);

  const primaryContact = contacts.find((c) => c.isPrimaryEmergency) || contacts[0];
  const primaryName = primaryContact
    ? language === 'hi'
      ? primaryContact.nameHi
      : primaryContact.nameEn
    : '';
  const urgentSmsText =
    language === 'hi'
      ? `आपातकालीन मदद: ${primaryName}, मुझे अभी तुरंत आपकी मदद की ज़रूरत है। कृपया मुझे तुरंत कॉल करें।`
      : `URGENT SOS: ${primaryName}, I need immediate help right now. Please call me immediately.`;

  const cardSurface = highContrast
    ? 'bg-black border-2 border-white text-white'
    : 'bg-white border-2 border-slate-300 text-slate-900 shadow-sm';

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className={`min-h-[56px] px-6 py-3 rounded-2xl font-bold text-lg flex items-center gap-3 border-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            highContrast
              ? 'bg-neutral-900 border-white text-white hover:bg-yellow-400 hover:text-black'
              : 'bg-white border-slate-300 text-slate-900 hover:bg-slate-100'
          }`}
        >
          <ArrowLeft className="w-6 h-6" aria-hidden="true" />
          <span>{t.backToHome}</span>
        </button>

        <button
          type="button"
          onClick={() => onSpeak(`${t.emergencyPageTitle}. ${t.emergencyPageSubtitle}`)}
          className={`min-h-[56px] px-5 py-3 rounded-2xl font-bold text-lg flex items-center gap-2 border-2 whitespace-nowrap shrink-0 cursor-pointer ${
            highContrast
              ? 'bg-yellow-400 text-black border-yellow-400 hover:bg-yellow-300'
              : 'bg-slate-900 text-white border-slate-900 hover:bg-slate-800'
          }`}
        >
          <Volume2 className="w-6 h-6" aria-hidden="true" />
          <span>{t.readAloud}</span>
        </button>
      </div>

      <div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
          {t.emergencyPageTitle}
        </h1>
        <p className={`mt-2 text-lg sm:text-xl ${highContrast ? 'text-neutral-200' : 'text-slate-700'}`}>
          {t.emergencyPageSubtitle}
        </p>
      </div>

      {/* Primary SOS Action Card */}
      <section
        className={`rounded-3xl p-6 sm:p-8 border-2 ${
          highContrast
            ? 'bg-neutral-950 border-yellow-400 text-white'
            : 'bg-red-50 border-red-400 text-slate-900'
        }`}
      >
        {!sosActivated ? (
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-3">
                <ShieldAlert
                  className={`w-9 h-9 shrink-0 ${highContrast ? 'text-yellow-400' : 'text-red-700'}`}
                  aria-hidden="true"
                />
                <h2 className="text-2xl sm:text-3xl font-extrabold">{t.triggerSosTitle}</h2>
              </div>
              <p className={`text-lg ${highContrast ? 'text-neutral-200' : 'text-slate-800'}`}>
                {t.triggerSosDesc}
              </p>
              {primaryContact && (
                <p className="text-lg font-bold pt-1 tabular-nums">
                  {primaryName} · {primaryContact.phone}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setSosActivated(true);
                onSpeak(t.sosSentTitle);
              }}
              className={`min-h-[72px] px-8 py-4 rounded-2xl font-extrabold text-xl flex items-center justify-center gap-3 transition-transform active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer ${
                highContrast
                  ? 'bg-yellow-400 text-black hover:bg-yellow-300 border-2 border-yellow-400'
                  : 'bg-red-700 text-white hover:bg-red-800 border-2 border-red-900 shadow-md'
              }`}
            >
              <ShieldAlert className="w-7 h-7" aria-hidden="true" />
              <span>{t.triggerSosBtn}</span>
            </button>
          </div>
        ) : (
          <div className="space-y-6" role="status" aria-live="polite">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className={`w-9 h-9 shrink-0 mt-1 ${highContrast ? 'text-yellow-400' : 'text-red-700'}`}
                aria-hidden="true"
              />
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold">{t.sosSentTitle}</h2>
                <p className={`mt-1 text-lg ${highContrast ? 'text-neutral-200' : 'text-slate-800'}`}>
                  {t.sosSentDesc}
                </p>
              </div>
            </div>

            {primaryContact && (
              <div className="flex flex-wrap gap-4">
                <a
                  href={`tel:${primaryContact.phone.replace(/\s+/g, '')}`}
                  className={`min-h-[68px] px-8 py-4 rounded-2xl font-extrabold text-xl flex items-center gap-3 ${
                    highContrast
                      ? 'bg-yellow-400 text-black hover:bg-yellow-300'
                      : 'bg-red-700 text-white hover:bg-red-800'
                  }`}
                >
                  <Phone className="w-7 h-7" aria-hidden="true" />
                  <span>
                    {t.callNowBtn}: {primaryName} ({primaryContact.phone})
                  </span>
                </a>

                <a
                  href={`sms:${primaryContact.phone.replace(/\s+/g, '')}?body=${encodeURIComponent(urgentSmsText)}`}
                  className={`min-h-[68px] px-7 py-4 rounded-2xl font-bold text-xl flex items-center gap-3 border-2 ${
                    highContrast
                      ? 'bg-black border-white text-white hover:bg-neutral-800'
                      : 'bg-white border-red-700 text-red-900 hover:bg-red-100'
                  }`}
                >
                  <MessageSquare className="w-7 h-7" aria-hidden="true" />
                  <span>{t.sendSmsBtn}</span>
                </a>

                <button
                  type="button"
                  onClick={() => setSosActivated(false)}
                  className={`min-h-[68px] px-6 py-4 rounded-2xl font-bold text-lg border-2 cursor-pointer ${
                    highContrast
                      ? 'bg-neutral-900 border-white text-white'
                      : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  {t.sosResetBtn}
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Official Emergency Helplines */}
      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold">{t.nationalHelplinesTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {NATIONAL_HELPLINES.map((helpline) => (
            <div key={helpline.id} className={`rounded-3xl p-6 flex flex-col justify-between gap-5 ${cardSurface}`}>
              <div className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-2xl font-extrabold">
                    {language === 'hi' ? helpline.titleHi : helpline.titleEn}
                  </h3>
                  <span
                    className={`text-3xl font-extrabold tabular-nums ${
                      highContrast ? 'text-yellow-400' : 'text-red-700'
                    }`}
                  >
                    {helpline.number}
                  </span>
                </div>
                <p className={`text-lg ${highContrast ? 'text-neutral-200' : 'text-slate-700'}`}>
                  {language === 'hi' ? helpline.descHi : helpline.descEn}
                </p>
              </div>

              <a
                href={`tel:${helpline.number}`}
                className={`min-h-[64px] w-full px-6 py-3 rounded-2xl font-extrabold text-xl flex items-center justify-center gap-3 transition-colors ${
                  highContrast
                    ? 'bg-yellow-400 text-black hover:bg-yellow-300'
                    : 'bg-red-700 text-white hover:bg-red-800'
                }`}
              >
                <Phone className="w-6 h-6" aria-hidden="true" />
                <span>
                  {t.callNowBtn} · {helpline.number}
                </span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Personal Saved Contacts */}
      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold">{t.personalEmergencyTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {contacts.map((contact) => {
            const cName = language === 'hi' ? contact.nameHi : contact.nameEn;
            const cRelation = language === 'hi' ? contact.relationHi : contact.relationEn;
            return (
              <div key={contact.id} className={`rounded-3xl p-6 flex flex-col justify-between gap-4 ${cardSurface}`}>
                <div>
                  <h3 className="text-xl font-extrabold">{cName}</h3>
                  <p className={`text-base mt-1 ${highContrast ? 'text-neutral-200' : 'text-slate-700'}`}>
                    {cRelation}
                  </p>
                  <p className="text-xl font-bold mt-2 tabular-nums">{contact.phone}</p>
                </div>

                <a
                  href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                  className={`min-h-[58px] w-full px-5 py-3 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 ${
                    highContrast
                      ? 'bg-yellow-400 text-black hover:bg-yellow-300'
                      : 'bg-emerald-700 text-white hover:bg-emerald-800'
                  }`}
                >
                  <Phone className="w-6 h-6" aria-hidden="true" />
                  <span>{t.callNowBtn}</span>
                </a>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
