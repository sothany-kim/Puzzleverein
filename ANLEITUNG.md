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
Das Menü steht in jeder Seite oben. Änderungen in allen 7 Dateien gleich machen.

## Vor dem Livegang ausfüllen
- `impressum.html`: ZVR-Zahl, Adresse, Vertretung
- `datenschutz.html`: vollständige Datenschutzerklärung (inkl. Hinweis auf GitHub Pages und Web3Forms)
- `mitgliedschaft.html`: echte IBAN und Web3Forms Access Key

## Formular einrichten (Web3Forms, gratis)
1. Auf web3forms.com die Vereins-Mailadresse eingeben → Access Key kommt per Mail.
2. In `mitgliedschaft.html` `HIER-ACCESS-KEY-EINTRAGEN` durch den Key ersetzen.
3. Jeder Antrag kommt danach als E-Mail an diese Adresse.

## Online stellen (GitHub Pages, gratis)
1. github.com → Konto anlegen → „New repository“ → Name z. B. `puzzleverein-website`, **Public**.
2. „uploading an existing file“ → den **Inhalt** dieses Ordners hineinziehen (inkl. Ordner `assets`) → „Commit changes“.
3. Settings → Pages → Source: „Deploy from a branch“, Branch `main`, Ordner `/ (root)` → Save.
4. Nach 1–2 Minuten: Testadresse `https://BENUTZERNAME.github.io/puzzleverein-website/`. Alles testen.

## Domain puzzleverein.at verbinden
1. GitHub: Settings → Pages → Custom domain: `puzzleverein.at` → Save.
2. Beim Domain-Anbieter **nur** diese Einträge setzen bzw. ersetzen:
   - A-Records für `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - CNAME `www` → `BENUTZERNAME.github.io`
3. **Nicht anfassen:** Einträge für `tauschen`, `meisterschaft` und MX (E-Mail).
4. Wenn die Domain erkannt ist: „Enforce HTTPS“ anhaken.
