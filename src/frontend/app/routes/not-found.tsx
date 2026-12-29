import { useTranslation } from "react-i18next";

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <main className="mx-auto max-w-5xl px-4 pt-8 text-center">
      <title>KinetoPlus</title>
      <h1 className="text-2xl font-medium">{t("notFoundTitle")}</h1>
      <p className="mt-2 text-muted-foreground">{t("notFoundDetails")}</p>
    </main>
  );
}
