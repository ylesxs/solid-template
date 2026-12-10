import { useI18n } from "../i18n/I18nProvider";

export default function AboutPage() {
  const { t } = useI18n();

  return (
    <section class="page-panel" aria-labelledby="about-heading">
      <h2 id="about-heading">{t("nav.about")}</h2>
      <p>{t("about.description")}</p>
    </section>
  );
}
