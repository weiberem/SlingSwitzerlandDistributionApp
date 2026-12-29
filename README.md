# Sling Aircraft Switzerland – Website

Händler-Website für die Schweiz (Deutsch, Französisch, Italienisch). Next.js mit App Router, TypeScript und Tailwind CSS, gehostet auf Vercel. Der Konfigurator ist ein eigenes Projekt und wird nur verlinkt.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Wo ändere ich was?

| Inhalt | Datei |
| --- | --- |
| Domain, E-Mail, Standorte, externe Links | `src/config/site.ts` |
| Texte in drei Sprachen | `src/i18n/dictionaries/{de,fr,it}.json` |
| Flugzeuge und Kennzahlen | `src/data/aircraft.ts` |
| Impressum und Datenschutz | `src/content/legal.ts` |
| Abschnitte der Startseite | `src/components/home/` |
| Security-Header und CSP | `next.config.ts` |

## Kontaktformular

`/api/contact` verschickt Anfragen per SMTP. Die Zugangsdaten gehören als Umgebungsvariablen nach Vercel, siehe `.env.example`. Fehlen sie oder schlägt der Versand fehl, zeigt das Formular einen Fehler mit vorbereitetem E-Mail-Link.

## Achtung: `public/` ist öffentlich

Jede Datei in `public/` kann von allen heruntergeladen werden. Interne Unterlagen wie Preislisten gehören nie dorthin. Sie liegen in `internal/` und werden nicht ausgeliefert.
