export type Messages = Record<keyof typeof import("./messages/en").default, string>;
export type MessageKey = keyof Messages;

const loaders = {
  "zh-CN": () => import("./messages/zh-CN"),
  en: () => import("./messages/en"),
};

export type Locale = keyof typeof loaders;

export const localeOptions: ReadonlyArray<{ id: Locale; label: string }> = [
  { id: "zh-CN", label: "简体中文" },
  { id: "en", label: "English" },
];

export function isLocale(value: string | null): value is Locale {
  return value !== null && Object.hasOwn(loaders, value);
}

export async function loadCatalog(locale: Locale) {
  const { default: messages } = await loaders[locale]();
  return { locale, messages };
}
