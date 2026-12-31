import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import AppRoutes from "./config/router";

function App() {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage || i18n.language;

  // The one place that keeps <html> and the tab title in step with the language.
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = i18n.dir(language);
    document.title = t("brand.name");
  }, [i18n, language, t]);

  return (
    <div className="min-h-screen w-full">
      <AppRoutes />
    </div>
  );
}

export default App;