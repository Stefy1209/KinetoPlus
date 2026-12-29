import { Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslation } from "react-i18next";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import { Button } from "~/components/ui/button";
import type { Route } from "./+types/root";
import "./app.css";
import "./i18n";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

// Runs before the page is drawn, so it never flashes in the wrong theme or language.
// Uses the saved choice, or the browser settings on the first visit.
const applySavedSettings = `
  const theme = localStorage.getItem("theme") ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.lang = localStorage.getItem("language") ?? (navigator.language.startsWith("ro") ? "ro" : "en");
`;

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script dangerouslySetInnerHTML={{ __html: applySavedSettings }} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

export default function App() {
  const { t, i18n } = useTranslation();
  const otherLanguage = i18n.language === "en" ? "ro" : "en";

  function switchLanguage() {
    document.documentElement.lang = otherLanguage;
    localStorage.setItem("language", otherLanguage);
    i18n.changeLanguage(otherLanguage);
  }

  return (
    <>
      <header className="flex justify-end gap-1 p-4">
        <Button variant="ghost" lang={otherLanguage} onClick={switchLanguage}>
          {otherLanguage === "ro" ? "Română" : "English"}
        </Button>
        <Button variant="ghost" size="icon" aria-label={t("toggleTheme")} onClick={toggleTheme}>
          <HugeiconsIcon icon={Moon02Icon} className="dark:hidden" />
          <HugeiconsIcon icon={Sun03Icon} className="hidden dark:block" />
        </Button>
      </header>
      <Outlet />
    </>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const { t } = useTranslation();
  let details: string = t("errorDetails");
  let stack: string | undefined;

  if (import.meta.env.DEV && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{t("errorTitle")}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
