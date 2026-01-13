
export interface LocationState {
  lat: number;
  lng: number;
  country?: string;
  city?: string;
  method: 'gps' | 'manual';
  error?: string;
}

export interface PrayerTime {
  name: string;
  time: string;
  id: string;
  icon: string;
  active: boolean;
}

export interface IslamicEvent {
  id: string;
  title: string;
  hijriDate: string;
  description: string;
  icon: string;
  color: string;
  gregorianDate: Date;
}

export enum NavigationTab {
  Home = 'Home',
  Calendar = 'Calendar',
  Events = 'Events',
  Settings = 'Settings',
  Legal = 'Legal'
}

export interface UserSettings {
  darkMode: boolean;
  primaryCalendar: 'Hijri' | 'Gregorian';
  notifications: Record<string, boolean>;
  prayerOverrides: Record<string, string | null>; // id -> "HH:mm AM/PM" or null for auto
  customEvents: Record<string, string[]>; // "Month Day" -> array of names, e.g. "Ramadan 1" -> ["My Event"]
  bookmarkedEvents: string[]; // List of event IDs
}

export interface LegalContent {
  title: string;
  content: string;
}
