import type { StoreSettings } from '../types/settings';
import { BRAND_CONFIG } from './config';
import { fetchFromAPI } from './apiClient';

const STORAGE_KEY = 'mstore_settings_v1';

export const DEFAULT_SETTINGS: StoreSettings = {
  whatsappNumber: '',
  phone: '',
  email: BRAND_CONFIG.email || 'admin@mstore.in',
  address: 'Kootanad, Palakkad',
  workingHours: '10:00 AM - 9:00 PM Daily',
  instagram: BRAND_CONFIG.instagram || 'https://instagram.com/m_store_official',
};

export const SettingsService = {
  getSettingsSync(): StoreSettings {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore fallback
    }
    return DEFAULT_SETTINGS;
  },

  async getSettings(): Promise<StoreSettings> {
    const data = await fetchFromAPI<StoreSettings>('/settings');
    if (data) {
      const merged = { ...DEFAULT_SETTINGS, ...data };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      return merged;
    }
    return this.getSettingsSync();
  },

  async updateSettings(newSettings: Partial<StoreSettings>): Promise<StoreSettings> {
    const current = this.getSettingsSync();
    const updated = { ...current, ...newSettings };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('mstore_settings_updated', { detail: updated }));
    }

    const savedData = await fetchFromAPI<StoreSettings>('/settings', {
      method: 'PUT',
      body: JSON.stringify(updated),
    });

    if (savedData) {
      const finalObj = { ...updated, ...savedData };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(finalObj));
      return finalObj;
    }

    return updated;
  },
};
