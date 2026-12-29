import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "~/locales/en.json";
import ro from "~/locales/ro.json";

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, ro: { translation: ro satisfies typeof en } },
  // The script in root.tsx sets the language of the page. There is no page during the build.
  lng: typeof document === "undefined" ? "en" : document.documentElement.lang,
  fallbackLng: "en",
  interpolation: { escapeValue: false }, // React already escapes the texts.
});

// Lets TypeScript check the keys given to t().
declare module "i18next" {
  interface CustomTypeOptions {
    resources: { translation: typeof en };
  }
}
