import { createSignal } from "solid-js";
import { useI18n } from "../../i18n/I18nProvider";
import "./Counter.css";

export function Counter() {
  const [count, setCount] = createSignal(0);
  const { t } = useI18n();

  return (
    <section class="counter" aria-labelledby="counter-heading">
      <h2 id="counter-heading">{t("counter.title")}</h2>
      <output class="counter-value" aria-label={t("counter.value")}>
        {count()}
      </output>
      <div class="counter-actions">
        <button type="button" onClick={() => setCount((value) => value - 1)}>
          {t("counter.decrement")}
        </button>
        <button type="button" onClick={() => setCount(0)} disabled={count() === 0}>
          {t("counter.reset")}
        </button>
        <button
          class="counter-increment"
          type="button"
          onClick={() => setCount((value) => value + 1)}
        >
          {t("counter.increment")}
        </button>
      </div>
    </section>
  );
}
