import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const SettingsContext = createContext(null);

const readCachedSettings = () => {
  try {
    const raw = localStorage.getItem('bca_site_settings_cache');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(readCachedSettings);
  const [loading, setLoading] = useState(true);

  const refreshSettings = useCallback(async () => {
    try {
      const res = await api.get('/settings');
      if (res.data?.success && res.data?.data) {
        setSettings(res.data.data);
        try {
          localStorage.setItem('bca_site_settings_cache', JSON.stringify(res.data.data));
        } catch {}
      }
    } catch (err) {
      console.error('Erreur chargement paramètres globaux:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSettings();
  }, [refreshSettings]);

  return (
    <SettingsContext.Provider value={{ settings, setSettings, refreshSettings, loading }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    return { settings: null, setSettings: () => {}, refreshSettings: async () => {}, loading: false };
  }
  return ctx;
};
