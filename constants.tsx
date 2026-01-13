
import React from 'react';
import { Sun, CloudSun, Sunset, Moon, Sunrise, Star, Info, ShieldCheck, FileText, Mail, Heart } from 'lucide-react';
import { IslamicEvent } from './types';

export const COLORS = {
  primary: '#10b981', // emerald-500
  secondary: '#059669', // emerald-600
  bg: '#f8fafc',
  card: '#ffffff',
  text: '#1e293b',
  textMuted: '#64748b',
};

export const ISLAMIC_EVENTS: IslamicEvent[] = [
  {
    id: 'isra-miraj',
    title: 'Isra and Miraj',
    hijriDate: 'Rajab 27',
    description: 'The Night Journey of Prophet Muhammad (PBUH) from Mecca to Jerusalem and his ascension to heaven.',
    icon: 'star',
    color: 'bg-emerald-50 border-emerald-400 text-emerald-800',
    gregorianDate: new Date(2025, 1, 26),
  },
  {
    id: 'mid-shaban',
    title: 'Mid-Shaban',
    hijriDate: "Shaʻban 15",
    description: 'A night of worship and seeking forgiveness, also known as Laylat al-Baraat.',
    icon: 'info',
    color: 'bg-emerald-50 border-emerald-400 text-emerald-800',
    gregorianDate: new Date(2025, 2, 14),
  },
  {
    id: 'ramadan-start',
    title: 'Ramadan Begins',
    hijriDate: 'Ramadan 1',
    description: 'The beginning of the holy month of fasting, prayer, and reflection.',
    icon: 'star',
    color: 'bg-emerald-50 border-emerald-400 text-emerald-800',
    gregorianDate: new Date(2025, 2, 29),
  },
  {
    id: 'laylat-al-qadr',
    title: 'Laylat al-Qadr',
    hijriDate: 'Ramadan 27',
    description: 'The Night of Power, marking the first revelation of the Quran.',
    icon: 'star',
    color: 'bg-emerald-50 border-emerald-400 text-emerald-800',
    gregorianDate: new Date(2025, 3, 25),
  },
  {
    id: 'eid-al-fitr',
    title: 'Eid al-Fitr',
    hijriDate: 'Shawwal 1',
    description: 'The Festival of Breaking the Fast, marking the end of Ramadan.',
    icon: 'star',
    color: 'bg-emerald-50 border-emerald-400 text-emerald-800',
    gregorianDate: new Date(2025, 3, 30),
  },
  {
    id: 'arafah',
    title: 'Day of Arafah',
    hijriDate: 'Dhuʻl-Hijjah 9',
    description: 'The holiest day in Islam, the second day of the Hajj pilgrimage.',
    icon: 'star',
    color: 'bg-emerald-50 border-emerald-400 text-emerald-800',
    gregorianDate: new Date(2025, 5, 5),
  },
  {
    id: 'eid-al-adha',
    title: 'Eid al-Adha',
    hijriDate: 'Dhuʻl-Hijjah 10',
    description: 'The Festival of Sacrifice, marking the completion of Hajj.',
    icon: 'star',
    color: 'bg-emerald-50 border-emerald-400 text-emerald-800',
    gregorianDate: new Date(2025, 5, 6),
  },
];

export const PRAYER_METADATA = [
  { id: 'fajr', name: 'Fajr', icon: <Sunrise className="w-5 h-5" /> },
  { id: 'dhuhr', name: 'Dhuhr', icon: <Sun className="w-5 h-5" /> },
  { id: 'asr', name: 'Asr', icon: <CloudSun className="w-5 h-5" /> },
  { id: 'maghrib', name: 'Maghrib', icon: <Sunset className="w-5 h-5" /> },
  { id: 'isha', name: 'Isha', icon: <Moon className="w-5 h-5" /> },
];

export const COUNTRIES = [
  "Pakistan", "Saudi Arabia", "Qatar", "United Arab Emirates", "Kuwait", "Oman", "Bahrain", "United Kingdom", "United States", "Canada", "Australia", "Turkey", "Malaysia", "Indonesia"
];

export interface CityData {
  name: string;
  lat: number;
  lng: number;
}

export const MAJOR_CITIES: Record<string, CityData[]> = {
  "Pakistan": [
    { name: "Faisalabad", lat: 31.4504, lng: 73.1350 },
    { name: "Lahore", lat: 31.5204, lng: 74.3587 },
    { name: "Karachi", lat: 24.8607, lng: 67.0011 },
    { name: "Islamabad", lat: 33.6844, lng: 73.0479 },
    { name: "Rawalpindi", lat: 33.5651, lng: 73.0169 },
    { name: "Multan", lat: 30.1575, lng: 71.5249 },
    { name: "Peshawar", lat: 34.0151, lng: 71.5249 },
    { name: "Quetta", lat: 30.1798, lng: 66.9750 }
  ],
  "Saudi Arabia": [
    { name: "Mecca", lat: 21.4225, lng: 39.8262 },
    { name: "Medina", lat: 24.5247, lng: 39.5692 },
    { name: "Riyadh", lat: 24.7136, lng: 46.6753 },
    { name: "Jeddah", lat: 21.4858, lng: 39.1925 },
    { name: "Dammam", lat: 26.4207, lng: 50.0888 }
  ],
  "Qatar": [
    { name: "Doha", lat: 25.2854, lng: 51.5310 },
    { name: "Al Rayyan", lat: 25.2905, lng: 51.4111 },
    { name: "Al Wakrah", lat: 25.1768, lng: 51.6048 },
    { name: "Al Khor", lat: 25.6839, lng: 51.5058 }
  ],
  "United Arab Emirates": [
    { name: "Dubai", lat: 25.2048, lng: 55.2708 },
    { name: "Abu Dhabi", lat: 24.4539, lng: 54.3773 },
    { name: "Sharjah", lat: 25.3463, lng: 55.4209 },
    { name: "Ajman", lat: 25.4052, lng: 55.5136 }
  ],
  "Kuwait": [
    { name: "Kuwait City", lat: 29.3759, lng: 47.9774 },
    { name: "Jahra", lat: 29.3375, lng: 47.6581 }
  ],
  "Oman": [
    { name: "Muscat", lat: 23.5859, lng: 58.4059 },
    { name: "Salalah", lat: 17.0151, lng: 54.0924 }
  ],
  "Bahrain": [
    { name: "Manama", lat: 26.2285, lng: 50.5860 },
    { name: "Riffa", lat: 26.1300, lng: 50.5550 }
  ],
  "United Kingdom": [
    { name: "London", lat: 51.5074, lng: -0.1278 },
    { name: "Birmingham", lat: 52.4862, lng: -1.8904 },
    { name: "Manchester", lat: 53.4808, lng: -2.2426 },
    { name: "Glasgow", lat: 55.8642, lng: -4.2518 }
  ],
  "United States": [
    { name: "New York", lat: 40.7128, lng: -74.0060 },
    { name: "Los Angeles", lat: 34.0522, lng: -118.2437 },
    { name: "Chicago", lat: 41.8781, lng: -87.6298 },
    { name: "Houston", lat: 29.7604, lng: -95.3698 }
  ],
  "Canada": [
    { name: "Toronto", lat: 43.6532, lng: -79.3832 },
    { name: "Vancouver", lat: 49.2827, lng: -123.1207 },
    { name: "Montreal", lat: 45.5017, lng: -73.5673 }
  ],
  "Australia": [
    { name: "Sydney", lat: -33.8688, lng: 151.2093 },
    { name: "Melbourne", lat: -37.8136, lng: 144.9631 },
    { name: "Perth", lat: -31.9505, lng: 115.8605 }
  ],
  "Turkey": [
    { name: "Istanbul", lat: 41.0082, lng: 28.9784 },
    { name: "Ankara", lat: 39.9334, lng: 32.8597 },
    { name: "Izmir", lat: 38.4237, lng: 27.1428 }
  ],
  "Malaysia": [
    { name: "Kuala Lumpur", lat: 3.1390, lng: 101.6869 },
    { name: "Johor Bahru", lat: 1.4854, lng: 103.7618 }
  ],
  "Indonesia": [
    { name: "Jakarta", lat: -6.2088, lng: 106.8456 },
    { name: "Surabaya", lat: -7.2575, lng: 112.7521 }
  ]
};

export const ANNUAL_EVENTS = [
  { title: 'Islamic New Year', hijri: 'Muharram 1' },
  { title: 'Day of Ashura', hijri: 'Muharram 10' },
  { title: 'Mawlid al-Nabi', hijri: 'Rabiʻ al-Awwal 12' },
  { title: 'Isra and Miraj', hijri: 'Rajab 27' },
  { title: 'Mid-Shaban', hijri: "Shaʻban 15" },
  { title: 'Ramadan Begins', hijri: 'Ramadan 1' },
  { title: 'Laylat al-Qadr', hijri: 'Ramadan 27' },
  { title: 'Eid al-Fitr', hijri: 'Shawwal 1' },
  { title: 'Day of Arafah', hijri: 'Dhuʻl-Hijjah 9' },
  { title: 'Eid al-Adha', hijri: 'Dhuʻl-Hijjah 10' },
];
