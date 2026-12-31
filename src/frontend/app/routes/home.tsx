import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import { clinics } from "~/data/clinics";
import type { Route } from "./+types/home";

export function clientLoader() {
  return clinics;
}

// Ignores case and diacritics, so "bucuresti" finds "București".
function normalize(text: string) {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export default function Home({ loaderData: clinics }: Route.ComponentProps) {
  const { t } = useTranslation();
  const [search, setSearch] = useState("");

  const results = clinics.filter((clinic) =>
    normalize(`${clinic.name} ${clinic.city} ${clinic.address}`).includes(normalize(search.trim()))
  );

  return (
    <main className="mx-auto max-w-3xl px-4 pt-4 pb-16">
      <title>KinetoPlus</title>
      <meta name="description" content={t("description")} />
      <h1 className="sr-only">KinetoPlus</h1>

      <div className="sticky top-0 z-10 -mx-1 mb-4 bg-background px-1 py-4">
        <Input
          type="search"
          aria-label={t("searchLabel")}
          placeholder={t("searchLabel")}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="block h-12 px-5"
        />
      </div>

      {results.length === 0 && (
        <p role="status" className="text-center text-muted-foreground">
          {t("noClinics")}
        </p>
      )}

      <ul className="flex flex-col gap-4">
        {results.map((clinic) => (
          <li key={clinic.id}>
            <Card className="sm:flex-row sm:items-center">
              <CardHeader className="flex-1">
                <CardTitle>
                  <h2>
                    <Link to={`/clinics/${clinic.id}`} className="underline-offset-4 hover:underline">
                      {clinic.name}
                    </Link>
                  </h2>
                </CardTitle>
                <CardDescription>
                  {clinic.address}, {clinic.city}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-start gap-1 sm:items-end [&_a]:max-w-full [&_a]:wrap-break-word [&_a]:underline-offset-4 [&_a]:hover:underline">
                {clinic.phoneNumber && (
                  <a href={`tel:${clinic.phoneNumber.replaceAll(" ", "")}`}>{clinic.phoneNumber}</a>
                )}
                {clinic.email && <a href={`mailto:${clinic.email}`}>{clinic.email}</a>}
                {clinic.website && <a href={clinic.website}>{t("website")}</a>}
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </main>
  );
}
