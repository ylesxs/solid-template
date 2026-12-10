import { createContext, createEffect, createMemo, createSignal, useContext } from "solid-js";
import type { ParentProps } from "solid-js";
import { appEnv } from "../config/env";
import { isLocale, loadCatalog } from "./catalogs";
import type { Locale, MessageKey } from "./catalogs";

const preferenceKey = "solid-template.locale";

function readLocalePreference(): string | null {
  try {
    return localStorage.getItem(preferenceKey);
  } catch {
    return null;
  }
}

function saveLocalePreference(locale: Locale) {
  try {
    localStorage.setItem(preferenceKey, locale);
  } catch {
    // The selected language remains active when browser storage is unavailable.
  }
}

function getInitialLocale(): Locale {
  const preference = readLocalePreference();
  if (isLocale(preference)) return preference;
  return isLocale(appEnv.defaultLocale) ? appEnv.defaultLocale : "zh-CN";
}

function createI18n() {
  const initialLocale = getInitialLocale();
  const initialCatalog = createMemo(() => loadCatalog(initialLocale));
  const [selectedCatalog, setSelectedCatalog] = createSignal<Awaited<ReturnType<typeof loadCatalog>>>();
  const [isChangingLocale, setIsChangingLocale] = createSignal(false);
  const [localeLoadFailed, setLocaleLoadFailed] = createSignal(false);

  const catalog = () => selectedCatalog() ?? initialCatalog();
  const locale = () => catalog().locale;
  const t = (key: MessageKey) => catalog().messages[key];
  const title = () => appEnv.title ?? t("app.title");

  createEffect(() => ({ locale: locale(), title: title() }), (metadata) => {
    document.documentElement.lang = metadata.locale;
    document.title = metadata.title;
  });

  async function changeLocale(nextLocale: Locale) {
    if (isChangingLocale() || nextLocale === locale()) return;

    setIsChangingLocale(true);
    setLocaleLoadFailed(false);

    try {
      const nextCatalog = await loadCatalog(nextLocale);
      setSelectedCatalog(nextCatalog);
      saveLocalePreference(nextLocale);
    } catch {
      setLocaleLoadFailed(true);
    } finally {
      setIsChangingLocale(false);
    }
  }

  return { locale, t, title, isChangingLocale, localeLoadFailed, changeLocale };
}

const I18nContext = createContext<ReturnType<typeof createI18n>>();

export function I18nProvider(props: ParentProps) {
  return <I18nContext value={createI18n()}>{props.children}</I18nContext>;
}

export function useI18n() {
  return useContext(I18nContext);
}
