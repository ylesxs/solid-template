import { For, Show } from "solid-js";
import { localeOptions } from "./catalogs";
import { useI18n } from "./I18nProvider";

export function LanguageSwitcher() {
  const { locale, t, isChangingLocale, localeLoadFailed, changeLocale } = useI18n();

  return (
    <div>
      <div class="language-switcher" role="group" aria-label={t("language.label")}>
        <For each={localeOptions}>
          {(option) => (
            <button
              type="button"
              lang={option.id}
              aria-pressed={locale() === option.id ? "true" : "false"}
              disabled={isChangingLocale()}
              onClick={() => void changeLocale(option.id)}
            >
              {option.label}
            </button>
          )}
        </For>
      </div>
      <Show when={localeLoadFailed()}>
        <p class="language-error" role="alert">{t("language.loadFailed")}</p>
      </Show>
    </div>
  );
}
