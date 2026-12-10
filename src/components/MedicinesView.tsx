import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Circle, Clock, Plus, Volume2 } from 'lucide-react';
import { COPY } from '../i18n';
import { Language, MedicineItem } from '../types';

interface MedicinesViewProps {
  language: Language;
  highContrast: boolean;
  medicines: MedicineItem[];
  onToggleTaken: (id: string) => void;
  onAddMedicine: (item: Omit<MedicineItem, 'id' | 'takenToday'>) => void;
  onBack: () => void;
  onSpeak: (text: string) => void;
}

export const MedicinesView: React.FC<MedicinesViewProps> = ({
  language,
  highContrast,
  medicines,
  onToggleTaken,
  onAddMedicine,
  onBack,
  onSpeak,
}) => {
  const t = COPY[language];
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [slot, setSlot] = useState<'morning' | 'afternoon' | 'night'>('morning');

  const cardSurface = highContrast
    ? 'bg-black border-2 border-white text-white'
    : 'bg-white border-2 border-slate-300 text-slate-900 shadow-sm';

  const slotLabel = (s: MedicineItem['timeSlot']) => {
    if (s === 'morning') return t.slotMorning;
    if (s === 'afternoon') return t.slotAfternoon;
    return t.slotNight;
  };

  const slotTimeDefault = (s: MedicineItem['timeSlot']) => {
    if (s === 'morning') return '08:30 AM';
    if (s === 'afternoon') return '01:30 PM';
    return '09:00 PM';
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddMedicine({
      nameEn: name.trim(),
      nameHi: name.trim(),
      dosageEn: dosage.trim() || '1 tablet',
      dosageHi: dosage.trim() || '1 गोली',
      timeSlot: slot,
      timeLabel: slotTimeDefault(slot),
    });
    setName('');
    setDosage('');
    setShowAdd(false);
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
          onClick={() => onSpeak(`${t.medicinesPageTitle}. ${t.medicinesPageSubtitle}`)}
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
            {t.medicinesPageTitle}
          </h1>
          <p className={`mt-2 text-lg sm:text-xl ${highContrast ? 'text-neutral-200' : 'text-slate-700'}`}>
            {t.medicinesPageSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAdd((prev) => !prev)}
          className={`min-h-[56px] px-6 py-3 rounded-2xl font-bold text-lg flex items-center gap-2 border-2 whitespace-nowrap shrink-0 cursor-pointer ${
            highContrast
              ? 'bg-yellow-400 text-black border-yellow-400 hover:bg-yellow-300'
              : 'bg-teal-700 text-white border-teal-900 hover:bg-teal-800'
          }`}
        >
          <Plus className="w-6 h-6" aria-hidden="true" />
          <span>{t.addMedicineBtn}</span>
        </button>
      </div>

      {showAdd && (
        <form onSubmit={handleSave} className={`rounded-3xl p-6 space-y-5 ${cardSurface}`}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="block space-y-2">
              <span className="text-lg font-bold block">{t.medicineNameLabel}</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full min-h-[56px] px-4 rounded-xl border-2 text-lg font-semibold ${
                  highContrast ? 'bg-neutral-900 border-white text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              />
            </label>
            <label className="block space-y-2">
              <span className="text-lg font-bold block">{t.medicineDoseLabel}</span>
              <input
                type="text"
                value={dosage}
                onChange={(e) => setDosage(e.target.value)}
                className={`w-full min-h-[56px] px-4 rounded-xl border-2 text-lg font-semibold ${
                  highContrast ? 'bg-neutral-900 border-white text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              />
            </label>
            <div className="space-y-2">
              <span className="text-lg font-bold block">{t.medicineSlotLabel}</span>
              <div className="grid grid-cols-3 gap-2">
                {(['morning', 'afternoon', 'night'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSlot(opt)}
                    className={`min-h-[56px] px-2 rounded-xl font-bold text-base border-2 cursor-pointer ${
                      slot === opt
                        ? highContrast
                          ? 'bg-yellow-400 text-black border-yellow-400'
                          : 'bg-teal-700 text-white border-teal-900'
                        : highContrast
                        ? 'bg-neutral-900 text-white border-white'
                        : 'bg-slate-50 text-slate-900 border-slate-300'
                    }`}
                  >
                    {slotLabel(opt)}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className={`min-h-[56px] px-7 py-3 rounded-2xl font-bold text-lg cursor-pointer ${
                highContrast ? 'bg-yellow-400 text-black' : 'bg-emerald-700 text-white hover:bg-emerald-800'
              }`}
            >
              {t.saveNameBtn}
            </button>
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className={`min-h-[56px] px-6 py-3 rounded-2xl font-bold text-lg border-2 cursor-pointer ${
                highContrast ? 'bg-neutral-900 border-white text-white' : 'bg-slate-100 border-slate-300 text-slate-900'
              }`}
            >
              {t.cancelBtn}
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {medicines.map((med) => {
          const medName = language === 'hi' ? med.nameHi : med.nameEn;
          const medDose = language === 'hi' ? med.dosageHi : med.dosageEn;

          return (
            <div
              key={med.id}
              className={`rounded-3xl p-6 flex flex-col justify-between gap-5 ${
                med.takenToday
                  ? highContrast
                    ? 'bg-neutral-950 border-2 border-yellow-400 text-white'
                    : 'bg-emerald-50 border-2 border-emerald-600 text-slate-900'
                  : cardSurface
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-base font-bold tabular-nums">
                  <Clock className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{slotLabel(med.timeSlot)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{med.timeLabel}</span>
                </div>
                <h2 className="text-2xl font-extrabold">{medName}</h2>
                <p className={`text-lg font-medium ${highContrast ? 'text-neutral-200' : 'text-slate-700'}`}>
                  {medDose}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onToggleTaken(med.id)}
                  className={`min-h-[64px] flex-1 px-6 py-3 rounded-2xl font-extrabold text-xl flex items-center justify-center gap-3 border-2 transition-colors cursor-pointer ${
                    med.takenToday
                      ? highContrast
                        ? 'bg-yellow-400 text-black border-yellow-400'
                        : 'bg-emerald-700 text-white border-emerald-800 hover:bg-emerald-800'
                      : highContrast
                      ? 'bg-neutral-900 text-white border-white hover:bg-yellow-400 hover:text-black'
                      : 'bg-white text-slate-900 border-slate-400 hover:bg-slate-100'
                  }`}
                >
                  {med.takenToday ? (
                    <CheckCircle2 className="w-7 h-7 shrink-0" aria-hidden="true" />
                  ) : (
                    <Circle className="w-7 h-7 shrink-0" aria-hidden="true" />
                  )}
                  <span>{med.takenToday ? t.takenDoneBtn : t.markTakenBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onSpeak(`${medName}. ${slotLabel(med.timeSlot)} ${med.timeLabel}. ${medDose}`)}
                  aria-label={t.readAloud}
                  className={`min-h-[64px] min-w-[64px] px-4 rounded-2xl border-2 flex items-center justify-center cursor-pointer ${
                    highContrast
                      ? 'bg-neutral-900 border-white text-white hover:bg-yellow-400 hover:text-black'
                      : 'bg-white border-slate-300 text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Volume2 className="w-6 h-6" aria-hidden="true" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
