# Little Legion Games – Webseite

Webseite des Studios mit einer Unterseite je Spiel.

**Hauptordner** (hier von Hand gepflegt): Studio-Startseite `index.html`/`en.html` mit einer Kachel je Spiel,
gemeinsames Impressum `impressum.html`/`imprint.html` (gilt für alle Spiele). Ein neues Spiel bekommt eine Kachel
auf beiden Startseiten und einen eigenen Unterordner.

**Unterordner je Spiel** (werden aus den Spiel-Repos erzeugt, hier nicht von Hand bearbeiten), mit eigener
Datenschutzerklärung (die Adressen stehen in der Play Console und dürfen sich nicht ändern):

- `built-in-a-day/` – aus dem Repo built-in-a-day (`node scripts/build-site.mjs`)
- `survival/` – aus dem Repo Survival_prototype (`npm run site`, Ausgabe `site-dist/survival/`)
