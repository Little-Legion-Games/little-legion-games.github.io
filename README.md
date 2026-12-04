# Little Legion Games – Webseite

Webseite des Studios mit einer Unterseite je Spiel.

**Hauptordner** (hier von Hand gepflegt): Studio-Startseite `index.html`/`en.html` mit einer Kachel je Spiel,
gemeinsames Impressum `impressum.html`/`imprint.html` (gilt für alle Spiele). Ein neues Spiel bekommt eine Kachel
auf beiden Startseiten und einen eigenen Unterordner.

**Unterordner je Spiel** (werden aus den Spiel-Repos erzeugt, hier nicht von Hand bearbeiten), mit eigener
Datenschutzerklärung (die Adressen stehen in der Play Console und dürfen sich nicht ändern):

- `built-in-a-day/` – aus dem Repo built-in-a-day (`node scripts/build-site.mjs`)
- `survival/` – aus dem Repo Survival_prototype (`npm run site`, Ausgabe `site-dist/survival/`)

## Vorgemerkte Änderungen (bei der nächsten Überarbeitung umsetzen)

- **Built in a Day als erstes Spiel** oben links auf beiden Startseiten (vor Mistkeeper) – Wunsch vom 02.12.2026.
- **Optik, entschieden 02.12.2026 (umsetzen):**
  1. Google-Play-Knopf (offizielles Abzeichen) auf jeder Spiel-Kachel, sobald das Spiel öffentlich ist.
  2. Ein breites Bild je Spiel oben auf der Kachel (Feature-Grafik aus dem Play-Store-Eintrag) statt nur des App-Symbols.
  3. Studio-Logo oben statt nur des Schriftzugs. Entwurf (Canva, Banner mit römischem Helm und „LLG“) liegt in `assets/logo/`: `llg-logo.png` (freigestellt), `llg-mark*.png` (kleines Symbol für Favicon/App-Größen). Vor der Nutzung: Rückwärts-Bildersuche, Markensuche „Little Legion“, Canva-Nutzungsbedingungen für KI-Bilder.
  4. Kurzer Abschnitt „Über uns“ (wer hinter Little Legion Games steht, faire Spiele ohne Glücksspiel-Truhen).
  6. Favicon (Browser-Reiter) und Vorschaubild für geteilte Links (Open-Graph-Bild).
- Nicht jetzt: Presse-Seite (Presskit), erst wenn Medien angeschrieben werden.
