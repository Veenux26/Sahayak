import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  MessageCircle,
  MessageSquare,
  Phone,
  ShieldCheck,
  UserPlus,
  Volume2,
} from 'lucide-react';
import { COPY } from '../i18n';
import { FamilyContact, HelpRequestLog, Language } from '../types';

interface FamilyHelpViewProps {
  language: Language;
  highContrast: boolean;
  contacts: FamilyContact[];
  helpLogs: HelpRequestLog[];
  onAddContact: (contact: Omit<FamilyContact, 'id'>) => void;
  onSetPrimaryEmergency: (id: string) => void;
  onLogHelpRequest: (log: Omit<HelpRequestLog, 'id' | 'createdAt'>) => void;
  onBack: () => void;
  onSpeak: (text: string) => void;
}

export const FamilyHelpView: React.FC<FamilyHelpViewProps> = ({
  language,
  highContrast,
  contacts,
  helpLogs,
  onAddContact,
  onSetPrimaryEmergency,
  onLogHelpRequest,
  onBack,
  onSpeak,
}) => {
  const t = COPY[language];
  const [selectedContactId, setSelectedContactId] = useState<string>(contacts[0]?.id ?? '');
  const [selectedOptionId, setSelectedOptionId] = useState<string>(t.askHelpOptions[0].id);
  const [copied, setCopied] = useState(false);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newRelation, setNewRelation] = useState('');
  const [newPhone, setNewPhone] = useState('');

  const activeContact = contacts.find((c) => c.id === selectedContactId) || contacts[0];
  const activeOption =
    t.askHelpOptions.find((opt) => opt.id === selectedOptionId) || t.askHelpOptions[0];

  const cardSurface = highContrast
    ? 'bg-black border-2 border-white text-white'
    : 'bg-white border-2 border-slate-300 text-slate-900 shadow-sm';

  const sanitizePhoneDigits = (phone: string) => phone.replace(/[^+\d]/g, '').replace(/^\+/, '');

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(activeOption.message);
      setCopied(true);
      if (activeContact) {
        onLogHelpRequest({
          topicEn: activeOption.label,
          topicHi: activeOption.label,
          contactName: language === 'hi' ? activeContact.nameHi : activeContact.nameEn,
        });
      }
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSaveNewContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newPhone.trim()) return;
    onAddContact({
      nameEn: newName.trim(),
      nameHi: newName.trim(),
      relationEn: newRelation.trim() || 'Family Helper',
      relationHi: newRelation.trim() || 'परिवार के सदस्य',
      phone: newPhone.trim(),
      isPrimaryEmergency: false,
    });
    setNewName('');
    setNewRelation('');
    setNewPhone('');
    setShowAddForm(false);
  };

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
          onClick={() => onSpeak(`${t.familyPageTitle}. ${t.familyPageSubtitle}`)}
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

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
            {t.familyPageTitle}
          </h1>
          <p className={`mt-2 text-lg sm:text-xl ${highContrast ? 'text-neutral-200' : 'text-slate-700'}`}>
            {t.familyPageSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm((prev) => !prev)}
          className={`min-h-[56px] px-6 py-3 rounded-2xl font-bold text-lg flex items-center gap-2 border-2 whitespace-nowrap shrink-0 cursor-pointer ${
            highContrast
              ? 'bg-yellow-400 text-black border-yellow-400 hover:bg-yellow-300'
              : 'bg-blue-700 text-white border-blue-900 hover:bg-blue-800'
          }`}
        >
          <UserPlus className="w-6 h-6" aria-hidden="true" />
          <span>{t.addFamilyBtn}</span>
        </button>
      </div>

      {/* Add Family Form (Simple 3-field inline card) */}
      {showAddForm && (
        <form onSubmit={handleSaveNewContact} className={`rounded-3xl p-6 space-y-5 ${cardSurface}`}>
          <h2 className="text-2xl font-extrabold">{t.addFamilyTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="block space-y-2">
              <span className="text-lg font-bold block">{t.nameLabel}</span>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className={`w-full min-h-[56px] px-4 rounded-xl border-2 text-lg font-semibold ${
                  highContrast ? 'bg-neutral-900 border-white text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              />
            </label>
            <label className="block space-y-2">
              <span className="text-lg font-bold block">{t.relationLabel}</span>
              <input
                type="text"
                value={newRelation}
                onChange={(e) => setNewRelation(e.target.value)}
                className={`w-full min-h-[56px] px-4 rounded-xl border-2 text-lg font-semibold ${
                  highContrast ? 'bg-neutral-900 border-white text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              />
            </label>
            <label className="block space-y-2">
              <span className="text-lg font-bold block">{t.phoneLabel}</span>
              <input
                type="tel"
                required
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
                className={`w-full min-h-[56px] px-4 rounded-xl border-2 text-lg font-semibold tabular-nums ${
                  highContrast ? 'bg-neutral-900 border-white text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              />
            </label>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className={`min-h-[56px] px-7 py-3 rounded-2xl font-bold text-lg cursor-pointer ${
                highContrast
                  ? 'bg-yellow-400 text-black hover:bg-yellow-300'
                  : 'bg-emerald-700 text-white hover:bg-emerald-800'
              }`}
            >
              {t.saveContactBtn}
            </button>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className={`min-h-[56px] px-6 py-3 rounded-2xl font-bold text-lg border-2 cursor-pointer ${
                highContrast
                  ? 'bg-neutral-900 border-white text-white'
                  : 'bg-slate-100 border-slate-300 text-slate-900 hover:bg-slate-200'
              }`}
            >
              {t.cancelBtn}
            </button>
          </div>
        </form>
      )}

      {/* Family Contact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {contacts.map((contact) => {
          const name = language === 'hi' ? contact.nameHi : contact.nameEn;
          const relation = language === 'hi' ? contact.relationHi : contact.relationEn;
          const isSelected = activeContact?.id === contact.id;

          return (
            <div
              key={contact.id}
              className={`rounded-3xl p-6 flex flex-col justify-between gap-5 ${
                isSelected
                  ? highContrast
                    ? 'bg-neutral-950 border-2 border-yellow-400 text-white'
                    : 'bg-blue-50 border-2 border-blue-700 text-slate-900 shadow-sm'
                  : cardSurface
              }`}
            >
              <div className="space-y-1.5">
                {contact.isPrimaryEmergency && (
                  <p className={`text-sm font-bold flex items-center gap-1.5 ${highContrast ? 'text-yellow-400' : 'text-red-700'}`}>
                    <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>{t.primaryEmergencyTag}</span>
                  </p>
                )}
                <h2 className="text-2xl font-extrabold">{name}</h2>
                <p className={`text-base font-medium ${highContrast ? 'text-neutral-200' : 'text-slate-700'}`}>
                  {relation}
                </p>
                <p className="text-xl font-bold pt-1 tabular-nums">{contact.phone}</p>
              </div>

              <div className="space-y-2.5">
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                  className={`min-h-[60px] w-full px-5 py-3 rounded-2xl font-extrabold text-lg flex items-center justify-center gap-2.5 ${
                    highContrast
                      ? 'bg-yellow-400 text-black hover:bg-yellow-300'
                      : 'bg-emerald-700 text-white hover:bg-emerald-800'
                  }`}
                >
                  <Phone className="w-6 h-6" aria-hidden="true" />
                  <span>{t.callNowBtn}</span>
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedContactId(contact.id)}
                    className={`min-h-[52px] px-3 py-2 rounded-xl font-bold text-base border-2 cursor-pointer ${
                      isSelected
                        ? highContrast
                          ? 'bg-white text-black border-white'
                          : 'bg-blue-700 text-white border-blue-800'
                        : highContrast
                        ? 'bg-neutral-900 text-white border-white'
                        : 'bg-white text-slate-900 border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {language === 'hi' ? 'चुनें' : 'Select'}
                  </button>

                  {!contact.isPrimaryEmergency && (
                    <button
                      type="button"
                      onClick={() => onSetPrimaryEmergency(contact.id)}
                      className={`min-h-[52px] px-3 py-2 rounded-xl font-bold text-sm border-2 cursor-pointer ${
                        highContrast
                          ? 'bg-neutral-900 text-yellow-300 border-yellow-400'
                          : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {t.setPrimaryEmergencyBtn}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Help Request Builder */}
      <section className={`rounded-3xl p-6 sm:p-8 space-y-6 ${cardSurface}`}>
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold">{t.askHelpSectionTitle}</h2>
          <p className={`mt-1 text-lg ${highContrast ? 'text-neutral-200' : 'text-slate-700'}`}>
            {t.askHelpSectionSubtitle}
          </p>
        </div>

        {/* Option buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {t.askHelpOptions.map((option) => {
            const active = option.id === activeOption.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelectedOptionId(option.id)}
                className={`min-h-[64px] p-4 rounded-2xl text-left text-lg font-bold border-2 transition-colors cursor-pointer ${
                  active
                    ? highContrast
                      ? 'bg-yellow-400 text-black border-yellow-400'
                      : 'bg-blue-700 text-white border-blue-900'
                    : highContrast
                    ? 'bg-neutral-900 text-white border-white hover:border-yellow-400'
                    : 'bg-slate-50 text-slate-900 border-slate-300 hover:bg-slate-100'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {/* Ready message preview & send buttons */}
        {activeContact && (
          <div
            className={`p-5 rounded-2xl border-2 space-y-4 ${
              highContrast ? 'bg-neutral-900 border-white' : 'bg-slate-50 border-slate-300'
            }`}
          >
            <p className="text-base font-bold">
              {language === 'hi' ? 'भेजने वाले को चुनें:' : 'Sending to:'}{' '}
              {language === 'hi' ? activeContact.nameHi : activeContact.nameEn} ({activeContact.phone})
            </p>
            <p className="text-xl font-semibold leading-relaxed">“{activeOption.message}”</p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={`https://wa.me/${sanitizePhoneDigits(activeContact.phone)}?text=${encodeURIComponent(
                  activeOption.message
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  onLogHelpRequest({
                    topicEn: activeOption.label,
                    topicHi: activeOption.label,
                    contactName: language === 'hi' ? activeContact.nameHi : activeContact.nameEn,
                  })
                }
                className={`min-h-[60px] px-6 py-3 rounded-2xl font-bold text-lg flex items-center gap-2.5 ${
                  highContrast
                    ? 'bg-yellow-400 text-black hover:bg-yellow-300'
                    : 'bg-emerald-700 text-white hover:bg-emerald-800'
                }`}
              >
                <MessageCircle className="w-6 h-6" aria-hidden="true" />
                <span>{t.sendWhatsAppBtn}</span>
              </a>

              <a
                href={`sms:${activeContact.phone.replace(/\s+/g, '')}?body=${encodeURIComponent(
                  activeOption.message
                )}`}
                onClick={() =>
                  onLogHelpRequest({
                    topicEn: activeOption.label,
                    topicHi: activeOption.label,
                    contactName: language === 'hi' ? activeContact.nameHi : activeContact.nameEn,
                  })
                }
                className={`min-h-[60px] px-6 py-3 rounded-2xl font-bold text-lg flex items-center gap-2.5 border-2 ${
                  highContrast
                    ? 'bg-black border-white text-white hover:bg-neutral-800'
                    : 'bg-white border-slate-400 text-slate-900 hover:bg-slate-100'
                }`}
              >
                <MessageSquare className="w-6 h-6" aria-hidden="true" />
                <span>{t.sendSmsBtn}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyMessage}
                className={`min-h-[60px] px-6 py-3 rounded-2xl font-bold text-lg flex items-center gap-2.5 border-2 cursor-pointer ${
                  highContrast
                    ? 'bg-black border-white text-white hover:bg-neutral-800'
                    : 'bg-white border-slate-400 text-slate-900 hover:bg-slate-100'
                }`}
              >
                {copied ? <Check className="w-6 h-6" aria-hidden="true" /> : <Copy className="w-6 h-6" aria-hidden="true" />}
                <span>{copied ? t.copiedFeedback : t.copyMessageBtn}</span>
              </button>
            </div>
          </div>
        )}

        {helpLogs.length > 0 && (
          <div className="pt-4 border-t-2 border-slate-200 space-y-2">
            <h3 className="text-lg font-bold">{t.recentRequestsTitle}</h3>
            <ul className="space-y-2">
              {helpLogs.slice(0, 3).map((log) => (
                <li key={log.id} className={`text-base font-medium ${highContrast ? 'text-neutral-200' : 'text-slate-700'}`}>
                  {language === 'hi' ? log.topicHi : log.topicEn} · {log.contactName} · {log.createdAt}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
};
