UI Kit

Et lite og gjenbrukbart komponentbibliotek bygget med React og TypeScript. Komponentene er utviklet med særlig fokus på universell utforming, automatisert testing og gjenbrukbarhet.

Prosjektet inneholder komponentene Button, TextField og Modal, samt en enkel demoside som viser hvordan de kan brukes sammen i et kontaktskjema.

## Formål

Jeg utviklet dette prosjektet for å øve på og demonstrere områder som ikke har kommet like tydelig frem i tidligere prosjekter:

- automatiserte komponenttester
- tastaturnavigasjon
- fokushåndtering
- bruk av ARIA-attributter
- gjenbrukbare og typesikre React-komponenter

Målet har vært å bygge komponenter som ikke bare fungerer visuelt, men som også kan brukes av personer som navigerer med tastatur eller benytter skjermleser.

## Komponenter

- Button

En gjenbrukbar knapp med støtte for:

- primary- og secondary-variant
- deaktivert tilstand med disabled
- lastetilstand med isLoading
- synlig fokusmarkering
- redusert animasjon ved prefers-reduced-motion

* TextField

Et tekstfelt som kan rendres som enten input eller textarea, med støtte for:

- tilknyttet label
- hjelpetekst
- feilmelding
- markering av ugyldig verdi
- kobling mellom feltet og tilhørende hjelpe- eller feilmelding

* Modal

Et tilgjengelig dialogvindu med støtte for:

- lukking med Escape
- lukking via lukkeknapp
- lukking ved klikk på bakgrunnen
- automatisk fokus når dialogen åpnes
- fokusfelle som holder tastaturnavigasjonen inne i dialogen
- tilbakeføring av fokus når dialogen lukkes

En liten demo-side (`src/App.tsx`) viser komponentene brukt sammen i et
enkelt kontaktskjema.

## Tilgjengelighetsvalg

| Komponent | Implementasjon                                  | Begrunnelse                                                                 |
| --------- | ----------------------------------------------- | --------------------------------------------------------------------------- | --- |
| Button    | Native `<button>`                               | Gir riktig semantikk, tastaturfokus og støtte for Enter og mellomromstasten |
| Button    | `aria-busy` ved lasting                         | Informerer skjermlesere om at en handling pågår                             |
| TextField | `label` koblet til feltet med `htmlFor` og `id` | Gjør at klikk på labelen fokuserer feltet                                   |
| TextField | `aria-invalid` og `aria-describedby`            | Kobler feilmeldingen til feltet for skjermlesere                            |
| Modal     | `role="dialog"` og `aria-modal="true"`          | Forteller skjermlesere at innholdet er en modal dialog                      |
| Modal     | Fokusfelle                                      | Holder tastaturfokuset inne i modalen                                       |
| Alle      | Synlig `:focus-visible`                         | Viser tastaturbrukeren hvilket element som har fokus                        |     |

## Komme i gang

npm install
npm run dev # starter demo-siden lokalt
npm test # kjører alle tester
npm run test:coverage

## Teknologier

- React 18 + TypeScript
- Vite
- Jest + React Testing Library
- @testing-library/user-event

## Videre arbeid

Kandidater til videre utvikling: Storybook for visuell dokumentasjon av
komponentene, samt flere komponenter (Accordion, Card, Select).
