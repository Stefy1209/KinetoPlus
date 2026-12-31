# KinetoPlus Pages

One short entry per page. The general frontend choices are in [frontend.md](frontend.md).

Every page has the language and light/dark buttons at the top, which come from
[root.tsx](../../src/frontend/app/root.tsx).

## Home

- **Address:** `/`
- **File:** [home.tsx](../../src/frontend/app/routes/home.tsx)
- **Shows:** A search bar and a horizontal card for each clinic, one per row. The clinic name
  opens the [clinic page](#clinic).
- **Search:** Filters the cards while typing, by name, city and address. It ignores case and
  diacritics, so `bucuresti` finds `București`. The search bar stays at the top while
  scrolling.
- **Data:** Artificial, from [clinics.ts](../../src/frontend/app/data/clinics.ts).

## Clinic

- **Address:** `/clinics/:id`
- **File:** [clinic.tsx](../../src/frontend/app/routes/clinic.tsx)
- **Shows:** The name, address, phone, email and website of one clinic, and a link back to all
  clinics. Contact details the clinic does not have are left out. If no clinic has the id, it
  shows the [not found](#not-found) message.
- **Data:** Artificial, from [clinics.ts](../../src/frontend/app/data/clinics.ts).

## Not found

- **Address:** Any address without a page.
- **File:** [not-found.tsx](../../src/frontend/app/routes/not-found.tsx)
- **Shows:** A message that the page does not exist.
