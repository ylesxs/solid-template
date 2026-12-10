import { Errored, Loading } from "solid-js";
import type { ParentProps } from "solid-js";
import { I18nProvider, useI18n } from "./i18n/I18nProvider";
import { LanguageSwitcher } from "./i18n/LanguageSwitcher";
import { Router, paths } from "./router/router";

function AppLayout(props: ParentProps) {
  const { t, title } = useI18n();

  return (
    <div class="app">
      <header class="app-header">
        <h1>{title()}</h1>
        <p>Rspack · TypeScript</p>
        <div class="mt-6 flex flex-wrap items-start justify-between gap-2">
          <nav class="app-nav" aria-label={t("nav.label")}>
            <a href={paths()}>{t("nav.home")}</a>
            <a href={paths.about}>{t("nav.about")}</a>
          </nav>
          <LanguageSwitcher />
        </div>
      </header>
      <main>
        <Loading fallback={<p role="status">{t("route.loading")}</p>}>
          {props.children}
        </Loading>
      </main>
    </div>
  );
}

export function App() {
  return (
    <Errored fallback={() => (
      <main class="app">
        <p role="alert">应用加载失败 / Could not load the application.</p>
        <button type="button" onClick={() => window.location.reload()}>重试 / Retry</button>
      </main>
    )}>
      <Loading fallback={<main class="app"><p role="status">加载中 / Loading…</p></main>}>
        <I18nProvider>
          <Router>{(route) => <AppLayout>{route.children}</AppLayout>}</Router>
        </I18nProvider>
      </Loading>
    </Errored>
  );
}
