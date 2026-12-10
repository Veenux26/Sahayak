import React, { useState } from 'react';
import { ArrowLeft, CheckSquare, MessageCircle, Phone, Square, Users, Volume2 } from 'lucide-react';
import { COPY, DAILY_SERVICES } from '../i18n';
import { FamilyContact, Language } from '../types';

interface ServicesViewProps {
  language: Language;
  highContrast: boolean;
  contacts: FamilyContact[];
  onAskFamily: () => void;
  onBack: () => void;
  onSpeak: (text: string) => void;
}

export const ServicesView: React.FC<ServicesViewProps> = ({
  language,
  highContrast,
  contacts,
  onAskFamily,
  onBack,
  onSpeak,
}) => {
  const t = COPY[language];
  const [selectedGroceries, setSelectedGroceries] = useState<string[]>([]);

  const primaryContact = contacts.find((c) => c.isPrimaryEmergency) || contacts[0];
  const sanitizePhoneDigits = (phone: string) => phone.replace(/[^+\d]/g, '').replace(/^\+/, '');

  const toggleGrocery = (item: string) => {
    setSelectedGroceries((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const groceryMessage =
    selectedGroceries.length > 0
      ? language === 'hi'
        ? `नमस्ते, कृपया मुझे यह सामान मंगवा दें: ${selectedGroceries.join(', ')}`
        : `Hello, could you please help order these groceries for me: ${selectedGroceries.join(', ')}`
      : language === 'hi'
      ? 'नमस्ते, कृपया मुझे दैनिक राशन मंगवाने में मदद करें।'
      : 'Hello, could you please help me order daily groceries?';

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
          onClick={() => onSpeak(`${t.servicesPageTitle}. ${t.servicesPageSubtitle}`)}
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
          {t.servicesPageTitle}
        </h1>
        <p className={`mt-2 text-lg sm:text-xl ${highContrast ? 'text-neutral-200' : 'text-slate-700'}`}>
          {t.servicesPageSubtitle}
        </p>
      </div>

      {/* Interactive Grocery Checklist */}
      <section className={`rounded-3xl p-6 sm:p-8 space-y-5 ${cardSurface}`}>
        <h2 className="text-2xl font-extrabold">{t.groceryChecklistTitle}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {t.groceryItems.map((item) => {
            const checked = selectedGroceries.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleGrocery(item)}
                className={`min-h-[60px] px-5 py-3 rounded-2xl font-bold text-lg flex items-center gap-3 border-2 text-left cursor-pointer transition-colors ${
                  checked
                    ? highContrast
                      ? 'bg-yellow-400 text-black border-yellow-400'
                      : 'bg-amber-100 text-slate-900 border-amber-600'
                    : highContrast
                    ? 'bg-neutral-900 text-white border-white'
                    : 'bg-slate-50 text-slate-900 border-slate-300 hover:bg-slate-100'
                }`}
              >
                {checked ? (
                  <CheckSquare className="w-6 h-6 shrink-0" aria-hidden="true" />
                ) : (
                  <Square className="w-6 h-6 shrink-0" aria-hidden="true" />
                )}
                <span>{item}</span>
              </button>
            );
          })}
        </div>

        {primaryContact && (
          <a
            href={`https://wa.me/${sanitizePhoneDigits(primaryContact.phone)}?text=${encodeURIComponent(
              groceryMessage
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`min-h-[64px] inline-flex items-center justify-center gap-3 px-7 py-3 rounded-2xl font-extrabold text-xl ${
              highContrast
                ? 'bg-yellow-400 text-black hover:bg-yellow-300'
                : 'bg-emerald-700 text-white hover:bg-emerald-800'
            }`}
          >
            <MessageCircle className="w-6 h-6" aria-hidden="true" />
            <span>
              {t.sendGroceryListBtn} ({language === 'hi' ? primaryContact.nameHi : primaryContact.nameEn})
            </span>
          </a>
        )}
      </section>

      {/* Step-by-step Service Guides */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {DAILY_SERVICES.map((service) => {
          const title = language === 'hi' ? service.titleHi : service.titleEn;
          const subtitle = language === 'hi' ? service.subtitleHi : service.subtitleEn;
          const steps = language === 'hi' ? service.stepsHi : service.stepsEn;

          return (
            <div key={service.id} className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 ${cardSurface}`}>
              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-extrabold">{title}</h2>
                  <p className={`mt-1 text-lg ${highContrast ? 'text-neutral-200' : 'text-slate-700'}`}>
                    {subtitle}
                  </p>
                </div>

                <ol className="space-y-2.5 list-decimal list-inside text-lg font-medium">
                  {steps.map((step, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onAskFamily}
                  className={`min-h-[58px] flex-1 px-5 py-3 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 cursor-pointer ${
                    highContrast
                      ? 'bg-yellow-400 text-black hover:bg-yellow-300'
                      : 'bg-blue-700 text-white hover:bg-blue-800'
                  }`}
                >
                  <Users className="w-6 h-6 shrink-0" aria-hidden="true" />
                  <span>{t.askFamilyHelpServiceBtn}</span>
                </button>

                {service.quickPhone && (
                  <a
                    href={`tel:${service.quickPhone.replace(/\s+/g, '')}`}
                    className={`min-h-[58px] px-5 py-3 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 border-2 ${
                      highContrast
                        ? 'bg-neutral-900 border-white text-white hover:bg-yellow-400 hover:text-black'
                        : 'bg-white border-slate-400 text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <Phone className="w-6 h-6 shrink-0" aria-hidden="true" />
                    <span>{t.callHelplineBtn}</span>
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
