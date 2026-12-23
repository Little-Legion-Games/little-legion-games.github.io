# Little Legion Games – Webseite

Webseite des Studios mit einer Unterseite je Spiel.

**Hauptordner** (hier von Hand gepflegt): Studio-Startseite `index.html`/`en.html` mit einer Kachel je Spiel,
gemeinsames Impressum `impressum.html`/`imprint.html` (gilt für alle Spiele). Ein neues Spiel bekommt eine Kachel
auf beiden Startseiten und einen eigenen Unterordner.

**Unterordner je Spiel** (werden aus den Spiel-Repos erzeugt, hier nicht von Hand bearbeiten), mit eigener
Datenschutzerklärung (die Adressen stehen in der Play Console und dürfen sich nicht ändern):

- `built-in-a-day/` – aus dem Repo built-in-a-day (`node scripts/build-site.mjs`)
- `survival/` – aus dem Repo Survival_prototype (`npm run site`, Ausgabe `site-dist/survival/`)

## Startseite (Stand 04.12.2026)

- Reihenfolge: Built in a Day, dann Mistkeeper. Kachel = Feature-Grafik (`assets/games/<spiel>-de|en.webp`, 800 px aus dem Play-Store-Bild), Symbol, Text, Hinweis „Bald bei Google Play“.
- (bis 20.12.: Kacheln mit Feature-Grafik, schwingendes Logo; ersetzt durch die neue Gestaltung unten) Abschnitt „Über uns“, Favicon (`llg-mark-32.png`, Apple `llg-mark-180.png`), Vorschaubild für geteilte Links `assets/og-image.png` (1200 × 630).

## Vorregistrierung (Stand 15.12.2026)

- Built in a Day: Kachel mit neuer Feature-Grafik (Tempel im Lorbeerkranz) und goldenem Knopf „Jetzt vorregistrieren“ zum Play-Store-Eintrag, Start 1. Januar 2027. Die Kachel ist dafür ein `div` mit zwei Links (Spielseite, Play Store) statt eines einzigen Links.
- Ab Start (1. Januar 2027): Knopf „Bei Google Play laden“ / „Get it on Google Play“, Hinweis „Jetzt erhältlich“.

## Social Media (Stand 15.12.2026)

- YouTube https://www.youtube.com/@LittleLegionGames und TikTok https://www.tiktok.com/@littlelegiongames: Abschnitt „Folge uns“ auf der Startseite und auf der Spielseite von Built in a Day (Quelle dort `site/pages`). Nur Links, keine eingebetteten Videos (sonst Datenschutzerklärung anpassen).

## Gestaltung (Stand 20.12.2026)

- Neue Gestaltung: Vollbild-Abschnitte mit Spielbildern (Rom aus dem Spiel gerendert, Mistkeeper-Hüter), wenig Text, eckige Knöpfe, feine Goldlinien. Gemeinsame Stile `assets/site.css`, Bilder `assets/img/`, Schriften selbst gehostet in `assets/fonts/` (Castoro Titling für Titel, Cinzel, Cormorant Garamond, Source Sans 3; SIL OFL, `assets/fonts/OFL.txt`). Keine Schriften von Google-Servern laden (Datenschutzerklärung sagt: keine Inhalte von Dritten).
- Wappen-Animation auf der Startseite: Logo in Ebenen `assets/img/crest-*.webp` (Speer, Tuch, Stange, Lorbeer), das Banner rollt sich ab; läuft beim Laden, bei Maus darüber und beim Antippen (aus bei „Bewegung reduzieren“).
- Spielseite Built in a Day nutzt dieselbe Gestaltung (Titel in Marcellus SC), Quelle im Repo built-in-a-day unter `site/`.

## Vorgemerkte Änderungen

- Sobald ein Spiel öffentlich ist: Hinweis „Bald bei Google Play“ durch das offizielle Google-Play-Abzeichen mit Link zum Store-Eintrag ersetzen.
- Nicht jetzt: Presse-Seite (Presskit), erst wenn Medien angeschrieben werden.
