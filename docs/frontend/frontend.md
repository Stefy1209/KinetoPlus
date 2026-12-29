# KinetoPlus Frontend

## Table of contents

1. [Overview](#overview)
   - [Purpose](#purpose)
   - [Technologies](#technologies)
   - [Conventions](#conventions)
2. [Decisions](#decisions)
   - [Decision template](#decision-template)
   - [React Router](#react-router)
   - [Single-page app](#single-page-app)
   - [Tailwind CSS](#tailwind-css)
   - [shadcn/ui](#shadcnui)
   - [Base UI](#base-ui)
   - [Maia preset](#maia-preset)
   - [Translations](#translations)
   - [Dark mode](#dark-mode)

---

## Overview

This chapter always describes the frontend as it is in the latest version of the code.

### Purpose

The frontend is the website people use to search for physiotherapy clinics. It runs
entirely in the browser and gets its data from the WebAPI through the
[endpoints](../endpoints/endpoints.md). It holds no business rules and never accesses the
database directly.

The pages are described in [pages.md](pages.md). For now they use artificial data from
`app/data` and do not call the WebAPI yet.

### Technologies

| Part | Choice | Why |
|---|---|---|
| Language | TypeScript | Finds type errors before the code runs. React Router also generates types for each route. |
| Framework | React with React Router in framework mode | Includes routing, data loading and the build setup, so we do not connect them ourselves. |
| Rendering | Single-page app (`ssr: false`) | The WebAPI is already the server, so the website needs no second one. |
| Styling | Tailwind CSS | Comes with the React Router template and is quick to work with. |
| Components | shadcn/ui | Built on Tailwind CSS, and the component code is in our repository. |
| Component behavior | Base UI | The default for shadcn/ui. Handles details such as keyboard navigation and focus. |
| Component style | Maia preset | Soft, rounded and spacious, which suits a health app for the public. |
| Icons and font | Hugeicons and Figtree | Come with the Maia preset. |
| Translations | react-i18next | Handles both languages, including plurals. |
| Dark mode | `dark` class on `<html>` | Already how the shadcn/ui colors switch. |

### Conventions

- The frontend lives in `src/frontend`, and its code in `src/frontend/app`.
- Every page is a route module in `app/routes` and is listed in `app/routes.ts`.
- Pages load data with `clientLoader` and send changes with `clientAction`. Both run in the
  browser and call the WebAPI.
- The frontend code never contains secrets, because anyone can read it in the browser.
- shadcn/ui components live in `app/components/ui` and are added one at a time, from
  `src/frontend`, with `npx shadcn@latest add <component>`.
- Imports from the `app` folder start with `~/` (`~/components/ui/button`). The shadcn/ui
  documentation uses `@/`, so copied examples must be changed.
- A component we have edited is never added again with `--overwrite`, because that replaces
  our changes.
- Every text shown to people is in `app/locales`, in `en.json` and `ro.json`. Pages get the
  texts with `useTranslation()`, for example `t("noClinics")`.
- Pages use the theme colors (`bg-card`, `text-muted-foreground`), so they work in light and
  dark mode.
- Colors and corner radius are changed through the variables in `app/app.css`.

---

## Decisions

### Decision template

Rules:
- Each important frontend choice gets one entry in this chapter and a line in the table of
  contents, added in the same branch as the change.
- When a choice changes, its entry and the [Overview](#overview) chapter are updated in the
  same branch.

Every entry has this structure:

#### Name of the choice

- **Author:**
- **Issue / branch:**
- **Choice:** What we use.
- **Reason:** Why it fits the project.
- **Trade-off:** What we give up.
- **File:** Link to the file where the choice is visible.

Alternatives:

| Alternative | Why not |
|---|---|
| — | — |

### React Router

- **Author:** Stefan
- **Issue / branch:** #4, #32 / 32-initialize-frontend
- **Choice:** React Router in framework mode, started from its default template.
- **Reason:** Simplicity and easy development. It stays close to plain React, and it can
  start as a simple browser app and add server rendering later.
- **Trade-off:** It has no visual components such as tables or search bars, so we need a
  component library.
- **File:** [routes.ts](../../src/frontend/app/routes.ts)

Alternatives:

| Alternative | Why not |
|---|---|
| Next.js | Much of its value is in server features, which overlap with our WebAPI, and there are more concepts to learn. |
| React with Vite only | We would have to add routing and data loading ourselves. |

### Single-page app

- **Author:** Stefan
- **Issue / branch:** #32 / 32-initialize-frontend
- **Choice:** React Router is used only for the frontend, with `ssr: false`.
- **Reason:** The WebAPI already handles the data and business rules. The website is built
  into static files, so there is no Node server to run next to it, and a mobile app could
  use the same WebAPI later.
- **Trade-off:** Clinic data appears only after the JavaScript runs, which some search
  engines and link previews handle poorly. If this becomes a problem, server rendering can
  be turned on and the WebAPI stays the same.
- **File:** [react-router.config.ts](../../src/frontend/react-router.config.ts)

Alternatives:

| Alternative | Why not |
|---|---|
| Server rendering | Needs a Node server next to the WebAPI. |
| Pre-rendering | Needs no server, but the website must be rebuilt to show new data. |
| React Router as the full stack | It would replace the WebAPI, which already exists. |

### Tailwind CSS

- **Author:** Stefan
- **Issue / branch:** #32 / 32-initialize-frontend
- **Choice:** Tailwind CSS, kept from the React Router template.
- **Reason:** It was already configured, it is widely used, and it is quick to work with
  because the styles are written as classes on the elements.
- **Trade-off:** Elements can end up with long lists of classes.
- **File:** [app.css](../../src/frontend/app/app.css)

Alternatives:

| Alternative | Why not |
|---|---|
| Plain CSS | We would have to remove Tailwind CSS from the template and write separate CSS files. |

### shadcn/ui

- **Author:** Stefan
- **Issue / branch:** #37 / 37-add-shadcnui-to-the-frontend
- **Choice:** shadcn/ui as the component library.
- **Reason:** It is built on Tailwind CSS and supports React Router. The component code is
  copied into our repository, so we can read it and change anything, and we add only the
  components we need. Its large community makes it easy to find examples and help.
- **Trade-off:** We maintain the copied code ourselves, so updates are manual.
- **File:** [components.json](../../src/frontend/components.json)

Alternatives:

| Alternative | Why not |
|---|---|
| HeroUI | Also uses Tailwind CSS and looks polished from the start, but gives less control and has a smaller community. |
| daisyUI | The simplest, but it is mostly styling, so we would build complex behavior ourselves. |
| Mantine | Has more ready-made components, but brings its own styling system next to Tailwind CSS. |
| MUI | Has more ready-made components, but brings its own styling system and the look of Material Design. |

### Base UI

- **Author:** Stefan
- **Issue / branch:** #37 / 37-add-shadcnui-to-the-frontend
- **Choice:** Base UI as the library under the shadcn/ui components.
- **Reason:** It is the default for new shadcn/ui projects and covers the components we need.
  We have no older code to stay compatible with.
- **Trade-off:** Changing it later means reworking the components, mostly dropdowns and
  dialogs.
- **File:** [button.tsx](../../src/frontend/app/components/ui/button.tsx)

Alternatives:

| Alternative | Why not |
|---|---|
| Radix UI | Fits projects that already have Radix code. |
| React Aria | Fits projects with very demanding accessibility or language needs. |

### Maia preset

- **Author:** Stefan
- **Issue / branch:** #37 / 37-add-shadcnui-to-the-frontend
- **Choice:** The Maia preset of shadcn/ui, with its Hugeicons icons, Figtree font and
  neutral colors.
- **Reason:** Its soft, rounded and spacious look suits a friendly health app for the public.
- **Trade-off:** Components are copied in this style, so changing the preset later means
  updating every component we have added.
- **File:** [components.json](../../src/frontend/components.json), where the style is
  `base-maia`

Alternatives:

| Alternative | Why not |
|---|---|
| Vega | The classic shadcn/ui look. A good second choice, but more neutral. |
| Nova | Compact, meant for dashboards with a lot of data. |
| Luma | Similar to Maia, but even softer. |

### Translations

- **Author:** Stefan
- **Issue / branch:** #36 / 36-implement-homepage
- **Choice:** react-i18next, with one JSON file per language. The first visit uses the browser
  language, and the choice made with the button is saved in the browser.
- **Reason:** It is an established library, and it handles plurals, which have three forms in
  Romanian. The whole website must be in both languages, so we need this from the start.
- **Trade-off:** Two more packages, and both languages are always downloaded.
- **File:** [i18n.ts](../../src/frontend/app/i18n.ts)

Alternatives:

| Alternative | Why not |
|---|---|
| Our own code | Simplest for a few texts, but we would have to write the plural rules ourselves. |
| react-intl | Also handles plurals, but every message is written in a special message syntax. |
| Lingui | Also handles plurals, but adds a step that collects and compiles the texts. |

### Dark mode

- **Author:** Claude
- **Issue / branch:** #36 / 36-implement-homepage
- **Choice:** A `dark` class on `<html>`, set by a small script before the page is drawn. The
  first visit uses the system setting, and the choice made with the button is saved in the
  browser.
- **Reason:** The shadcn/ui colors already use this class, and the page never flashes in the
  wrong mode.
- **Trade-off:** After someone uses the button, the website no longer follows their system
  setting.
- **File:** [root.tsx](../../src/frontend/app/root.tsx)

Alternatives:

| Alternative | Why not |
|---|---|
| System setting only | People could not choose the mode themselves. |
