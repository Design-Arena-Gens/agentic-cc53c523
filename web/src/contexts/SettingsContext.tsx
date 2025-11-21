"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { locales } from "@/i18n/dictionary";

type Locale = (typeof locales)[number];

type SettingsState = {
  locale: Locale;
  notificationsEnabled: boolean;
};

type SettingsContextValue = SettingsState & {
  toggleNotifications: () => void;
  setLocale: (locale: Locale) => void;
};

const defaultState: SettingsState = {
  locale: "ar",
  notificationsEnabled: true,
};

const SettingsContext = createContext<SettingsContextValue>({
  ...defaultState,
  toggleNotifications: () => undefined,
  setLocale: () => undefined,
});

const STORAGE_KEY = "sweet-salty-settings";

export const SettingsProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [state, setState] = useState<SettingsState>(() => {
    if (typeof window === "undefined") return defaultState;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    try {
      const parsed = JSON.parse(raw) as SettingsState;
      return locales.includes(parsed.locale) ? parsed : defaultState;
    } catch (error) {
      console.error("Failed to parse settings", error);
      return defaultState;
    }
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    const isArabic = state.locale === "ar";
    document.documentElement.lang = state.locale;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [state]);

  const value = useMemo<SettingsContextValue>(
    () => ({
      ...state,
      toggleNotifications: () =>
        setState((prev) => ({
          ...prev,
          notificationsEnabled: !prev.notificationsEnabled,
        })),
      setLocale: (locale) =>
        setState((prev) =>
          locale === prev.locale ? prev : { ...prev, locale }
        ),
    }),
    [state]
  );

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
