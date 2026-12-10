import { useI18n } from "../i18n/I18nProvider";

export default function NotFoundPage() {
  const { t } = useI18n();

  return (
    <section class="page-panel" aria-labelledby="not-found-heading">
      <h2 id="not-found-heading">{t("notFound.title")}</h2>
      <a href="/">{t("notFound.returnHome")}</a>
    </section>
  );
}
