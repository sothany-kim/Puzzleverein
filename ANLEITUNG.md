# Website Puzzleverein Österreich – Anleitung

## Welche Datei ist was?

| Datei | Seite |
|---|---|
| `index.html` | Startseite |
| `aktuelles.html` | News (die 3 obersten erscheinen automatisch auf der Startseite) |
| `ueber-uns.html` | Über uns |
| `puzzle-swap.html` | Puzzle Swap |
| `mitgliedschaft.html` | Mitgliedschaft + Antragsformular |
| `impressum.html`, `datenschutz.html` | Rechtliches |
| `assets/style.css` | Farben, Schriften, Gestaltung (für alle Seiten) |
| `assets/logo.png` | Logo |

## Texte ändern
Datei öffnen, Text zwischen den Tags ändern (z. B. `<p>Dein Text</p>`), speichern. Nur den Text anfassen, nicht die `<...>`-Teile.

**Direkt auf GitHub:** Datei anklicken → Stift-Symbol ✏️ → ändern → „Commit changes“. Nach ca. 1 Minute ist die Änderung online.

## Neuen News-Beitrag anlegen
In `aktuelles.html` steht eine Anleitung im Kommentar: einen `<article>`-Block kopieren, ganz oben einfügen, Inhalt anpassen.

## Menü ändern
Das Menü steht in jeder Seite oben. Änderungen müssen in allen Dateien gemacht werden.

## Domain puzzleverein.at verbinden
1. GitHub: Settings → Pages → Custom domain: `puzzleverein.at` → Save.
2. Beim Domain-Anbieter **nur** diese Einträge setzen bzw. ersetzen:
   - A-Records für `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - CNAME `www` → `BENUTZERNAME.github.io`
3. **Nicht anfassen:** Einträge für `tauschen`, `meisterschaft` und MX (E-Mail).
4. Wenn die Domain erkannt ist: „Enforce HTTPS“ anhaken.
