export type Language = 'en' | 'hi';

export type ActiveTab = 'home' | 'family' | 'medicines' | 'services' | 'emergency';

export type TextScale = 'normal' | 'large';

export interface FamilyContact {
  id: string;
  nameEn: string;
  nameHi: string;
  relationEn: string;
  relationHi: string;
  phone: string;
  isPrimaryEmergency?: boolean;
}

export interface MedicineItem {
  id: string;
  nameEn: string;
  nameHi: string;
  dosageEn: string;
  dosageHi: string;
  timeSlot: 'morning' | 'afternoon' | 'night';
  timeLabel: string;
  takenToday: boolean;
}

export interface HelpRequestLog {
  id: string;
  topicEn: string;
  topicHi: string;
  contactName: string;
  createdAt: string;
}

export interface DailyServiceItem {
  id: string;
  titleEn: string;
  titleHi: string;
  subtitleEn: string;
  subtitleHi: string;
  stepsEn: string[];
  stepsHi: string[];
  quickPhone?: string;
  category: 'bills' | 'groceries' | 'doctor' | 'bank';
}
