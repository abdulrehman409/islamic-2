
import React, { useState, useEffect } from 'react';
import { Home, Calendar as CalendarIcon, Star, Settings as SettingsIcon, Compass, Clock as ClockIcon } from 'lucide-react';
import { NavigationTab, LocationState, UserSettings } from './types';
import { getHijriDate } from './utils/calculations';
import HomeScreen from './screens/Home';
import CalendarScreen from './screens/Calendar';
import EventsScreen from './screens/Events';
import SettingsScreen from './screens/Settings';
import LegalScreen from './screens/Legal';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavigationTab>(NavigationTab.Home);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [location, setLocation] = useState<LocationState>(() => {
    const saved = localStorage.getItem('islamic_companion_location');
    return saved ? JSON.parse(saved) : {
      lat: 21.4225, // Default to Mecca
      lng: 39.8262,
      city: 'Mecca',
      country: 'Saudi Arabia',
      method: 'manual'
    };
  });
  
  const [settings, setSettings] = useState<UserSettings>(() => {
    const saved = localStorage.getItem('islamic_companion_settings');
    const defaults: UserSettings = {
      darkMode: false,
      primaryCalendar: 'Hijri',
      notifications: { fajr: true, dhuhr: true, asr: true, maghrib: true, isha: true },
      prayerOverrides: {},
      customEvents: {},
      bookmarkedEvents: []
    };
    if (!saved) return defaults;
    try {
      const parsed = JSON.parse(saved);
      return { ...defaults, ...parsed };
    } catch {
      return defaults;
    }
  });

  const [legalTarget, setLegalTarget] = useState<string>('Privacy Policy');

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem('islamic_companion_settings', JSON.stringify(settings));
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('islamic_companion_location', JSON.stringify(location));
  }, [location]);

  const handleNav = (tab: NavigationTab) => setActiveTab(tab);

  const renderContent = () => {
    switch (activeTab) {
      case NavigationTab.Home:
        return <HomeScreen location={location} settings={settings} setSettings={setSettings} currentTime={currentTime} />;
      case NavigationTab.Calendar:
        return <CalendarScreen settings={settings} setSettings={setSettings} />;
      case NavigationTab.Events:
        return <EventsScreen settings={settings} setSettings={setSettings} />;
      case NavigationTab.Settings:
        return (
          <SettingsScreen 
            settings={settings} 
            setSettings={setSettings} 
            location={location} 
            setLocation={setLocation} 
            onLegalClick={(target) => {
              setLegalTarget(target);
              setActiveTab(NavigationTab.Legal);
            }}
          />
        );
      case NavigationTab.Legal:
        return <LegalScreen target={legalTarget} onBack={() => setActiveTab(NavigationTab.Settings)} settings={settings} />;
      default:
        return <HomeScreen location={location} settings={settings} setSettings={setSettings} currentTime={currentTime} />;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${settings.darkMode ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
      {/* Header - Adjusted contrast for better visibility */}
      <header className={`sticky top-0 z-50 px-6 py-4 flex items-center justify-between border-b transition-all duration-300 ${settings.darkMode ? 'bg-slate-900 border-slate-800 shadow-md shadow-black/20' : 'bg-white border-slate-200 shadow-sm'}`}>
        <div className="flex items-center gap-4">
          <div className="bg-emerald-600 p-2.5 rounded-[18px] text-white shadow-emerald-500/20 dark:shadow-none shadow-lg">
            <Compass size={22} />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight leading-none text-slate-900 dark:text-white">Islamic Companion</h1>
            <p className="text-[10px] text-emerald-600 font-black uppercase tracking-widest mt-1.5">{getHijriDate(currentTime)}</p>
          </div>
        </div>
        {/* Header Clock Pill */}
        <div className={`flex items-center gap-2 px-4 py-2 rounded-2xl border transition-colors ${settings.darkMode ? 'bg-slate-800 border-slate-700 shadow-inner' : 'bg-white border-slate-200 shadow-sm'}`}>
          <ClockIcon size={14} className="text-slate-500" />
          <span className={`text-sm font-black tabular-nums ${settings.darkMode ? 'text-white' : 'text-slate-900'}`}>
            {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto max-w-2xl mx-auto w-full p-4 sm:p-8 pb-32">
        {renderContent()}
      </main>

      {/* Bottom Navigation - Adjusted contrast and depth */}
      <nav className={`fixed bottom-0 left-0 right-0 z-50 px-2 sm:px-6 py-4 flex items-center justify-around border-t transition-all duration-300 ${settings.darkMode ? 'bg-slate-900 border-slate-800 shadow-[0_-8px_20px_rgba(0,0,0,0.4)]' : 'bg-white border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]'} backdrop-blur-md`}>
        {[
          { id: NavigationTab.Home, icon: Home, label: 'Home' },
          { id: NavigationTab.Calendar, icon: CalendarIcon, label: 'Calendar' },
          { id: NavigationTab.Events, icon: Star, label: 'Events' },
          { id: NavigationTab.Settings, icon: SettingsIcon, label: 'Settings' },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleNav(tab.id)}
              className={`flex flex-col items-center gap-1.5 min-w-[72px] px-2 py-2 rounded-[24px] transition-all relative ${
                isActive ? 'text-emerald-600' : 'text-slate-400 dark:text-slate-100'
              }`}
            >
              {isActive && (
                <div className="absolute inset-0 bg-emerald-50 dark:bg-emerald-900/30 rounded-[24px] -z-10 animate-in zoom-in-90 duration-200"></div>
              )}
              <tab.icon size={22} strokeWidth={isActive ? 2.5 : 2} className={isActive ? 'text-emerald-600' : 'text-slate-400 dark:text-white'} />
              <span className={`text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-center whitespace-nowrap ${isActive ? 'text-emerald-600' : 'text-slate-400 dark:text-white'}`}>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer Info */}
      <footer className="text-center py-10 text-slate-400 dark:text-slate-500 text-[10px] font-black uppercase tracking-widest px-8 mb-20 opacity-80">
        <p>Offline First • Private • Secure</p>
      </footer>
    </div>
  );
};

export default App;
