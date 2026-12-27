import React from 'react';
import { Sun, Moon, Monitor, Globe, Bell } from 'lucide-react';
import { clsx } from 'clsx';
import { Modal } from './ui/Modal';
import { useThemeStore, useSettingsStore } from '../store';
import { useTranslation } from '../i18n';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { theme, setTheme } = useThemeStore();
  const {
    unlockedSoundEnabled,
    relockedSoundEnabled,
    setUnlockedSoundEnabled,
    setRelockedSoundEnabled,
  } = useSettingsStore();
  const { t, locale, setLocale } = useTranslation();

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t('settings.title') || 'Settings'} size="lg">
      <div className="space-y-6">
        {/* Theme */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-gray-900 dark:text-white flex items-center gap-2">
            <Sun className="w-4 h-4 text-gray-500" />
            {t('settings.theme') || 'Theme'}
          </h3>
          <div className="flex items-center gap-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-lg w-fit">
            <button
              onClick={() => setTheme('light')}
              className={clsx('flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors', theme === 'light' ? 'bg-white dark:bg-gray-600 shadow-sm text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white')}
            >
              <Sun className="w-4 h-4" />
              {t('header.themeLight')}
            </button>
            <button
              onClick={() => setTheme('system')}
              className={clsx('flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors', theme === 'system' ? 'bg-white dark:bg-gray-600 shadow-sm text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white')}
            >
              <Monitor className="w-4 h-4" />
              {t('header.themeSystem')}
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={clsx('flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors', theme === 'dark' ? 'bg-white dark:bg-gray-600 shadow-sm text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white')}
            >
              <Moon className="w-4 h-4" />
              {t('header.themeDark')}
            </button>
          </div>
        </div>

        {/* Language */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-gray-900 dark:text-white flex items-center gap-2">
            <Globe className="w-4 h-4 text-gray-500" />
            {t('settings.language') || 'Language'}
          </h3>
          <div className="flex items-center gap-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-lg w-fit">
            <button
              onClick={() => setLocale('en')}
              className={clsx('px-4 py-1.5 rounded-md text-sm font-medium transition-colors', locale === 'en' ? 'bg-white dark:bg-gray-600 shadow-sm text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white')}
            >
              English
            </button>
            <button
              onClick={() => setLocale('fr')}
              className={clsx('px-4 py-1.5 rounded-md text-sm font-medium transition-colors', locale === 'fr' ? 'bg-white dark:bg-gray-600 shadow-sm text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white')}
            >
              Français
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-gray-900 dark:text-white flex items-center gap-2">
            <Bell className="w-4 h-4 text-gray-500" />
            {t('settings.notifications') || 'Notifications'}
          </h3>
          <label className="flex items-start justify-between gap-4 cursor-pointer">
            <div className="flex-1">
              <div className="text-sm text-gray-900 dark:text-white">
                {t('settings.unlockedSound') || 'Sound on unlock'}
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                {t('settings.unlockedSoundDesc') || 'Play a sound when a lockbox is unlocked.'}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={unlockedSoundEnabled}
              onClick={() => setUnlockedSoundEnabled(!unlockedSoundEnabled)}
              className={clsx(
                'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800',
                unlockedSoundEnabled ? 'bg-primary-600' : 'bg-gray-300 dark:bg-gray-600'
              )}
            >
              <span
                className={clsx(
                  'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                  unlockedSoundEnabled ? 'translate-x-6' : 'translate-x-1'
                )}
              />
            </button>
          </label>
          <label className="flex items-start justify-between gap-4 cursor-pointer">
            <div className="flex-1">
              <div className="text-sm text-gray-900 dark:text-white">
                {t('settings.relockedSound') || 'Sound on relock'}
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                {t('settings.relockedSoundDesc') || 'Play a sound when a lockbox is automatically relocked.'}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={relockedSoundEnabled}
              onClick={() => setRelockedSoundEnabled(!relockedSoundEnabled)}
              className={clsx(
                'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800',
                relockedSoundEnabled ? 'bg-primary-600' : 'bg-gray-300 dark:bg-gray-600'
              )}
            >
              <span
                className={clsx(
                  'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                  relockedSoundEnabled ? 'translate-x-6' : 'translate-x-1'
                )}
              />
            </button>
          </label>
        </div>
      </div>
    </Modal>
  );
};
