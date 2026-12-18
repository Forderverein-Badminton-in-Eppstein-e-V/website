# TSV Eppstein Badminton – Website (GitHub Pages)

## Überblick

Statische Jekyll-Website der Badminton-Abteilung des TSV Eppstein bzw. des
Förderverein Badminton in Eppstein e.V., gehostet auf GitHub Pages.

- **Repo:** https://github.com/Forderverein-Badminton-in-Eppstein-e-V/website
  (Branch `main`)
- **Live-Domain:** https://tsv-eppstein-badminton.de (Custom Domain via
  `CNAME`-Datei, DNS und Domain bei Netcup)
  
Kein Datenbank-Backend, kein Server-seitiger Code – alles wird beim Push
automatisch von GitHub aus den Quelldateien zu fertigem HTML gebaut (siehe
"Jekyll-Grundprinzip" unten) und direkt ausgeliefert.

## Struktur

```
/
├── index.html                  ← Startseite
├── impressum.html, datenschutz.html, ueber-uns.html, foerderverein.html, ...
├── spielbetrieb*.html          ← Übersicht + 5 Unterseiten
├── galerie*.html               ← Übersicht + 4 Themen-Seiten (Jekyll)
├── news.html                   ← Newsliste (Jekyll)
├── kontakt.html                ← Kontaktformular (Formspree)
├── 404.html                    ← eigene Fehlerseite im Vereinsdesign
├── CNAME                       ← Custom-Domain-Konfiguration für GitHub Pages
├── <schlüssel>.txt             ← IndexNow-Schlüssel für Bing (siehe SEO)
├── .github/workflows/indexnow.yml ← meldet geänderte Seiten an IndexNow
├── _layouts/
│   ├── default.html            ← gemeinsames HTML-Grundgerüst (Kopf, Header, Hero, Footer, Script)
│   └── post.html               ← Layout für einzelne News-Post-Seiten
├── _includes/
│   ├── header.html             ← Topbar + Logo + Navigation (Liquid-Schleife über _data/nav.yml)
│   ├── footer.html              ← Vereinsinfos + rechtliche Links
│   ├── sidebar-trainingszeiten.html  ← Trainingszeiten-Box (Modul für Sidebar)
│   ├── aktuelles.html          ← Startseiten-Box "Termine + News"
│   ├── ankuendigungen.html     ← Terminliste darin (+ termine-auswahl/-spiel, termin-zeile)
│   └── schema-sportsclub.html  ← strukturierte Daten (JSON-LD, schema.org/SportsClub)
├── _data/
│   ├── nav.yml                 ← Navigationsstruktur (an EINER Stelle pflegen)
│   ├── mannschaften.yml        ← Mannschaftsdaten (Liga, Links, Kader)
│   ├── sponsoren.yml           ← Sponsoren-Liste
│   ├── ankuendigungen.yml      ← eigene Termine für die Startseite (z. B. Turniere)
│   ├── spiele.yml              ← kommende Ligaspiele (automatisch von der Ergebnischeck-Routine)
│   └── gallery.yml             ← Bild-Daten für die Galerie-Seiten
├── _config.yml                 ← Jekyll-Konfiguration (Plugins, Vereins-Kennzahlen, SEO)
├── _posts/
│   └── YYYY-MM-DD-titel.md     ← News-Beiträge (URL verschachtelt nach Datum, s.u.)
├── assets/
│   ├── css/style.css           ← komplettes Design (Farben, Schrift, Layout)
│   ├── js/main.js              ← Mobile-Menü, Galerie-Paginierung, Lightbox
│   ├── fonts/                  ← selbst gehostete Google Fonts (Oswald, Source Sans 3)
│   ├── img/site/               ← normale Layout-Bilder (Logo, Favicon, Vereinsfotos)
│   ├── img/gallery/<thema>/<jahr>/  ← Galerie-Fotos (.webp)
│   └── docs/                   ← PDFs (Satzung, Mitgliedsanträge)
└── README.md                   ← diese Datei (von Jekyll beim Build ignoriert, siehe _config.yml exclude)
```

## Jekyll-Grundprinzip

GitHub Pages baut die Seite automatisch mit **Jekyll**, sobald eine Datei
oben mit einem Front-Matter-Block (`---`) beginnt. Kein `Gemfile` nötig,
das ist bei GitHub Pages eingebaut.

**Jede normale Seite besteht nur aus Front Matter + eigentlichem Inhalt.**
Das komplette `<html>`-Grundgerüst steckt zentral in `_layouts/default.html`
und wird automatisch drumherum gebaut:

```html
---
layout: default
title: "Seitentitel"
description: "Meta-Beschreibung für Suchmaschinen"
---
<div class="container page-body">
  ...eigentlicher Seiteninhalt...
</div>
```

### Front-Matter-Felder (Seiten mit `layout: default`)

| Feld | Pflicht? | Zweck |
|---|---|---|
| `layout` | ja, immer `default` | aktiviert das gemeinsame Grundgerüst |
| `title` | ja | Seitentitel, u. a. für Hero-Überschrift (Fallback für `hero_title`) und `<title>`-Tag – Layout hängt automatisch `– {{ site.title }}` an (siehe `_layouts/default.html`). Auf der Startseite bewusst themenbezogen formuliert (nicht nur der Markenname), da "Eppstein" auch eine bekannte, unabhängige Stadt in Hessen ist und ein unterscheidendes Keyword im wichtigsten Title-Tag der Seite fehlte |
| `description` | ja | Meta-Description für Suchmaschinen (siehe Abschnitt SEO) |
| `hero_title` | nein | überschreibt die H1 in der Hero-Sektion, falls sie vom `title` abweichen soll (z. B. bei den Galerie-Seiten) |
| `hero_image` | nein | schaltet auf die große Foto-Hero-Variante um (aktuell nur `index.html`) |
| `hero_subtitle`, `hero_cta_text`, `hero_cta_url` | nein | nur relevant zusammen mit `hero_image` |
| `hero_position` | nein | Bildausschnitt des Hero-Fotos als CSS-`background-position` (z. B. `"center 35%"`); ohne Angabe gilt `left center` aus `style.css` |
| `noindex` | nein | setzt `<meta name="robots" content="noindex, nofollow">` (aktuell nur Impressum/Datenschutz) |
| `sitemap` | nein | `false` schließt die Seite aus `sitemap.xml` aus (aktuell nur Impressum/Datenschutz) |

News-Posts (`_posts/*.md`) brauchen **kein** `layout:` mehr im Front
Matter selbst – das setzt ein `defaults:`-Block in `_config.yml`
automatisch (`layout: post`). Das war früher schon mal vergessen worden
und hat zu unformatierten Post-Seiten geführt, daher der Schutz.

### Was bewusst NICHT im Layout steckt

Weil es sich von Seite zu Seite unterscheidet:

- Die `.layout`-Grid-Struktur mit Hauptinhalt + Sidebar
- `{% include sidebar-trainingszeiten.html %}` – nur auf Seiten, die die
  Box zeigen sollen
- Sonderfälle wie die Förderverein-Seite (eigene Bild-Sidebar statt
  Trainingszeiten) oder die Datenschutzerklärung (keine Sidebar, volle
  Breite)

### Wichtige Konventionen

- **Alle internen Links/Pfade sind root-relativ, mit führendem Slash**
  (`/kontakt.html`, nicht `kontakt.html`). Die Seite läuft an der
  Domain-Wurzel (eigene Custom Domain, kein Unterpfad), dadurch
  funktioniert das unabhängig davon, unter welchem Pfad eine Seite
  selbst liegt – wichtig vor allem für die News-Posts (siehe unten),
  die verschachtelt nach Datum liegen.
- **Post-Permalinks folgen Jekylls Standard-Schema**
  (`permalink: /:year/:month/:day/:title.html` in `_config.yml`),
  landen also verschachtelt nach Datum (z. B. `/2026/08/22/titel.html`).
  Das funktioniert nur, weil alle Links/Pfade root-relativ sind (siehe
  Punkt oben) – bei Pfaden ohne führenden Slash würden CSS, Bilder und
  Navigation auf jeder Post-Seite ins Leere zeigen, weil der Browser sie
  relativ zum verschachtelten Datums-Unterpfad auflösen würde.
- **Navigation ändern:** nur `_data/nav.yml` anpassen –
  `_includes/header.html` muss dafür nicht angefasst werden.
- **Kein Gendern in Fließtexten** (weder `:innen`, `*innen`, `/innen` noch
  Binnen-I). Stattdessen entweder einen neutralen Begriff finden (z. B.
  "Mitglieder", "Teilnehmende" nur falls es wirklich neutral gemeint ist)
  oder einfach die klassische männliche Form verwenden (z. B. "Spieler",
  "Teilnehmer"). Gilt für alle Seiten, News-Posts und Front-Matter-Texte
  (Title/Description).

### Lokal testen

Jekyll lässt sich in einer Linux-Umgebung einfach per `apt-get install
jekyll ruby-jekyll-seo-tag ruby-jekyll-sitemap` installieren, dann
`jekyll build` im Repo-Root ausführen und den Ordner `_site/` prüfen.
Ein einfacher `python -m http.server` reicht **nicht**, um
`{% include %}`/`{% for %}`/Layouts darzustellen – das braucht echtes
Jekyll. **Jede nicht-triviale Code-Änderung sollte vor dem Ausliefern so
getestet werden**, nicht blind gepusht.

## Design-System

- **Farben:** kräftiges Wappen-Blau (`--court`) für Header/Footer, ein
  kräftiges Wappen-Gold (`--accent`) als Akzent für Buttons/Links –
  alles als CSS-Variablen in `assets/css/style.css` zentral definiert.
  Angelehnt an die Farben im Vereinswappen, aber abgeschwächt/verfeinert
  gegenüber den reinen Wappenfarben.
  Dazu sparsam das Wappen-Rot (`--wappen-rot`), aktuell nur für den
  Derby-Tag in der Terminliste.
- **Schrift:** "Oswald" (kondensiert, sportlich) für Überschriften/Nav,
  "Source Sans 3" für Fließtext – beide selbst gehostet (siehe unten).
- **Wiederkehrendes Element:** gestrichelte Trennlinie (`.court-divider`)
  erinnert an eine Feldmarkierung; Statistik-Badges statt reinem
  Fließtext für Kennzahlen.
- **Externe Links:** bekommen automatisch ein kleines SVG-Pfeil-Icon
  (`a[target="_blank"]::after` in `style.css`, per CSS-Maske eingefärbt,
  passt sich automatisch der Textfarbe an) – gilt auch für Buttons.
- **Responsive:** Menü klappt unter 860px zu einem Burger-Menü zusammen.
  Untermenüs (Über uns/Spielbetrieb/Galerie) öffnen sich am Desktop per
  Hover, auf Mobile per Klick auf einen eigenen Pfeil-Button neben dem
  Hauptlink (`initSubmenuToggles()` in `main.js`) – der Hauptlink selbst
  führt weiterhin direkt zur Übersichtsseite.

## Content-Verwaltung

Alle wiederkehrenden Inhalte sind datengetrieben (`_data/*.yml`) statt
hart codiertem HTML – ein neuer Eintrag bedeutet i. d. R. nur eine
YAML-Datei anpassen, kein HTML.

### Navigation (`_data/nav.yml`)

Ein Eintrag pro Hauptmenüpunkt, optional mit `submenu`. Felder:
`label`, `url`, `submenu`, `button` (als Button statt Link darstellen,
aktuell für "Mitgliedsantrag"), `external` (öffnet in neuem Tab).
Submenu-Einträge können zusätzlich `description` (Kartentext für
Übersichtsseiten wie `spielbetrieb.html`) und `data_key` (Verknüpfung zu
`_data/gallery.yml`, siehe unten) haben.

### Mannschaften (`_data/mannschaften.yml`)

Ein Eintrag pro Mannschaft: `name`, `liga`, `tabelle_url`,
`spielplan_url` (Pflicht), optional `bild` (Dateiname in
`assets/img/site/`), `mannschaftsfuehrer`, `spieler` (Liste der Namen auf
dem Teambild, von links nach rechts), `spieler_ohne_bild` (Liste
weiterer Spieler, die noch nicht mit auf dem Teambild sind).
Fehlende optionale Felder werden auf `spielbetrieb-mannschaften.html`
einfach nicht angezeigt, kein Fehler. Liga-Tabellen/Spielpläne verlinken direkt
zu nuLiga (BVRP). Ein Live-Einbetten der Tabelle wurde geprüft und
verworfen: nuLiga hat kein offizielles Embed-Feature, und das
Badhub-Widget (plugin.badhub.de) lädt im iframe Google Analytics. Die
Website verzichtet bewusst auf Google und damit auf einen Cookie-Banner
(siehe "GoatCounter" unten).

### Galerie (`galerie.html` + `galerie-*.html`)

- Datenquelle: `_data/gallery.yml` – pro Thema (`stadtmeisterschaft`,
  `laenderspiele`, `kinder_jugendturniere`, `strohhutfest`) eine Liste
  von Jahren, pro Jahr eine Liste von Bild-Dateinamen. Neuestes Jahr
  steht in der Liste zuerst (wird dann auch zuerst angezeigt).
  **Ausnahme `strohhutfest`:** bewusst ohne Jahres-Unterteilung, nur eine
  flache Liste von Bildern (`- datei: shf-1.webp`), Dateien direkt unter
  `assets/img/gallery/strohhutfest/` (kein Jahresordner). Die Kachel auf
  `galerie.html` zeigt dafür statt "Neueste Bilder: <Jahr>" die Bildanzahl.
- Dateinamen-Schema: `<thema>-<jahr>-<nummer>.webp`, dreistellig
  durchnummeriert, z. B. `stadtmeisterschaft-2025-001.webp`. Ursprünglich
  wurden `.jpg` verwendet, wurde aber komplett auf `.webp` umgestellt
  (kleinere Dateigröße).
- Bilddateien liegen unter `assets/img/gallery/<thema>/<jahr>/<dateiname>`.
- **Paginierung:** jedes Jahres-Grid zeigt anfangs nur 12 Bilder, Rest
  per "Weitere Bilder laden"-Button (clientseitig, `initGalleryPagination()`
  in `main.js`). Portionsgröße pro Grid überschreibbar via
  `data-page-size="N"` am `.gallery-grid`-Element.
- **Lightbox:** Klick auf ein Bild öffnet es groß im selben Fenster statt
  in neuem Tab, mit Vor/Zurück-Navigation und Escape zum Schließen
  (`initLightbox()` in `main.js`).
- Neues Jahr = neuer Eintrag in `_data/gallery.yml` + neuer Bilderordner,
  kein HTML anfassen nötig.
- **Offen:** `laenderspiele` ist in `_data/gallery.yml` noch leer (`[]`),
  bis Bilder dafür hochgeladen sind. Die Galerie-Seite zeigt bis dahin
  automatisch einen "noch keine Bilder"-Hinweis
  (`empty-state`).
- **Duplikation vermieden:** Die Karten-Übersicht auf `galerie.html`
  generiert sich automatisch aus dem `submenu` des "Galerie"-Eintrags in
  `_data/nav.yml` (per `data_key` verknüpft mit `_data/gallery.yml`, für
  die dynamische "Neueste Bilder: <Jahr>"-Anzeige). Genauso funktioniert
  `spielbetrieb.html` mit dem "Spielbetrieb"-Submenu. Ein neuer
  Menüpunkt mit Untermenü taucht dadurch automatisch im Dropdown UND in
  der Kachel-Übersicht auf.

### News (`news.html`)

- Neue Beiträge kommen als einzelne Dateien in `_posts/`.
- Dateiname **muss** mit dem Datum beginnen: `YYYY-MM-DD-titel.md`.
- Front Matter: nur `title:` und `date:` nötig (kein `layout:`, siehe
  oben – wird automatisch gesetzt).
- **Bild(er) zum Post:** optionales `images:`-Feld im Front Matter statt
  Bild inline in den Markdown-Text zu setzen – erscheint dann auf der
  einzelnen Post-Seite rechts neben dem Text (an der Stelle, an der auf
  anderen Seiten die Trainingszeiten-Box steht; auf Mobile darunter),
  nicht im Fließtext. Dateien liegen flach unter `assets/img/news/`,
  Dateiname mit Datum des Posts als Präfix (analog zum Post-Dateinamen),
  z. B. `assets/img/news/2026-08-22-titel.jpg`. Pro Bild ein Listeneintrag
  mit `src` (Pfad mit führendem Slash) und `alt` (dient auch als
  Bildunterschrift), optional `width`/`height` (verhindert Layout-Sprung
  beim Laden):
  ```yaml
  images:
    - src: /assets/img/news/2026-08-22-titel.jpg
      alt: "Kurze Bildbeschreibung"
      width: 261
      height: 392
  ```
  Mehrere Einträge sind möglich, werden dann untereinander in der
  Sidebar angezeigt. Ohne `images:`-Feld sieht die Post-Seite aus wie
  bisher (volle Breite, keine Sidebar).
- **Alternativ Bilder im Fließtext** (z. B. bei langen Beiträgen mit
  Kapiteln wie dem Jahresrückblick): statt `images:` direkt im Text vor
  den passenden Absatz ein
  `<figure class="figure-float rechts"><img src="/assets/..." alt="..." width="..." height="..." loading="lazy"><figcaption>...</figcaption></figure>`
  setzen (`rechts` oder `links`, gern abwechselnd; Zusatzklasse `schmal`
  für Hochformat). Das Bild steht neben dem Text, auf Mobile darüber; die nächste `##`-Überschrift
  beginnt automatisch unter dem Bild. Beides nicht mischen.
- Inhalt: normaler Markdown-Text (`**fett**` etc. funktioniert). Für
  externe Links im Post-Text **kein** Markdown-`[Text](url)` verwenden,
  sondern rohes HTML mit `target="_blank" rel="noopener"` – Markdown-Links
  unterstützen kein `target`-Attribut. Interne Links/Bilder im Post-Text
  brauchen den führenden Slash (`/kontakt.html`, `/assets/img/site/...`),
  da jeder Post unter einem verschachtelten Datums-Pfad liegt (siehe
  "Wichtige Konventionen" oben) – ohne Slash würden sie relativ zu
  diesem Unterpfad aufgelöst und ins Leere zeigen.
- Jeder Post bekommt automatisch eine eigene Seite (`_layouts/post.html`,
  Permalink verschachtelt nach Datum, z. B. `/2026/08/22/titel.html`)
  sowie einen Eintrag in der News-Liste (`news.html`, zeigt nur
  Zusammenfassung + "Weiterlesen"-Link) und in der Startseiten-Vorschau
  (aktuell die 4 neuesten, Datum + Titel als kompakte Liste).

### Sponsoren (`sponsoren.html`)

Datenquelle: `_data/sponsoren.yml` – ein Eintrag pro Sponsor (`name`,
`logo`-Dateiname, optional `website`). Logo-Datei nach
`assets/img/site/` hochladen, dann eintragen.

### Termine & News auf der Startseite ("Aktuelles")

Unter Willkommenstext + Trainingszeiten steht eine cremefarbene Box
(`_includes/aktuelles.html`): links die Terminliste ("Termine & Spiele"),
rechts die 3 neuesten News (Titel + Datum). Gibt es keinen aktiven
Termin, nehmen die News die volle Breite ein.

Die Terminliste ist eine weiße Liste mit einer Zeile pro Termin
(Wochentag + Datum, Titel mit farbigem Tag, darunter eine Info-Zeile
"Info · Spielort · Infos", jeweils nur wenn vorhanden). Sie mischt zwei Quellen, gemeinsam nach Datum sortiert:

- **Eigene Termine** aus `_data/ankuendigungen.yml` (Turniere,
  Vereinsfeiern …), von Hand gepflegt. Pro Eintrag: `datum` (erster Tag),
  optional `bis` (letzter Tag bei mehrtägigen Terminen), `titel`, optional
  `typ` (Text des Tags, Standard "Verein"), optional `info` (eine kurze
  Zeile) und optional `link_url`. Alle nicht abgelaufenen Einträge werden
  **immer** angezeigt, egal wie weit in der Zukunft – also erst eintragen,
  wenn sie auf die Startseite sollen. Zusätzlich optional `ort`
  (Spielort, erscheint als Link mit dem Namen; "Isenachsporthalle"
  verlinkt automatisch unsere Hallenseite, sonst `ort_url` angeben).
- **Das nächste Spiel jeder Mannschaft** aus `_data/spiele.yml`. Die Datei
  enthält alle kommenden Ligaspiele (Heim und Auswärts) und wird
  ausschließlich von der Ergebnischeck-Routine (siehe unten) bei jedem
  Lauf komplett neu geschrieben – nicht von Hand bearbeiten. Die Website
  wählt beim Build pro Mannschaft das nächste Spiel aus; ein Derby zählt
  für beide Mannschaften und erscheint nur einmal. Titel "Heim vs. Gast"
  (tatsächlicher Gastgeber zuerst, eigene Mannschaften als "Team x"), Tag
  "Heim", "Auswärts" oder "Derby", Info-Zeile mit Uhrzeit und Spielort
  als Link mit dem Hallennamen: auswärts `halle` mit Link auf
  `https://badhub.de/bvrp/halle/<halle_id>` (ohne `halle` kein Ort), bei
  Heim- und Derbyspielen "Isenachsporthalle" mit Link auf unsere
  Hallenseite.
  Mannschaften werden nicht fest verdrahtet – ein neues "Team 4" in der
  Datei erscheint automatisch.

Logik in `_includes/termine-auswahl.html` (Auswahl),
`_includes/ankuendigungen.html` (Liste/Sortierung),
`_includes/termine-spiel.html` und `_includes/termin-zeile.html` (Zeile).
Die Überschrift heißt "Termine & Spiele", solange mindestens ein Spiel
angezeigt wird, sonst "Termine". Externe Links öffnen in neuem Fenster
(mit Extern-Symbol), interne Pfade root-relativ.

Wichtig: Was angezeigt wird, entscheidet sich nur beim Build. Deshalb
schreibt die Routine `spiele.yml` bei jedem Lauf mit neuem Feld `stand`
(Datum des Laufs, wird nicht angezeigt) – so entsteht jede Woche ein
Commit und damit ein Build, und Vergangenes verschwindet spätestens nach
einer Woche.

### Globale Vereins-Kennzahlen (`_config.yml`)

Zahlen wie Mitgliederzahl, Gründungsjahr oder Anzahl Mannschaften stehen
zentral unter `verein:` in `_config.yml` und werden auf mehreren Seiten
per Liquid eingebunden (`{{ site.verein.mitglieder_gesamt }}` usw.) –
Startseite, Über uns, Abteilung & Verein, Mannschaften. Verfügbare Werte:
`gegruendet`, `mitglieder_gesamt`, `mitglieder_kinder`,
`mitglieder_erwachsene`, `mannschaften_aktuell`, `saison_start_monat`,
`saison_aktuell`. Liga-Infos pro Mannschaft stehen NICHT hier, sondern
strukturiert in `_data/mannschaften.yml` (siehe oben).

## Bilder & Assets

### Ordnerstruktur

```
assets/img/
├── site/                          ← normale Layout-Bilder (Vereinsfotos, Hero-Bilder, Logo, Favicon, Sponsoren)
├── news/                          ← Bilder zu einzelnen News-Posts (siehe Abschnitt News unten)
└── gallery/                       ← alle Galerie-Bilder, nach Thema UND Jahr sortiert (.webp)
    ├── stadtmeisterschaft/
    │   ├── 2025/
    │   └── 2026/
    ├── laenderspiele/              (noch leer)
    ├── jugendturniere/
    └── strohhutfest/               (ohne Jahresordner, Bilder direkt hier)
```

Kein separates Thumbnail-Bild nötig – die Galerie zeigt die Originale in
einem CSS-Grid mit `loading="lazy"`. Fotos vor dem Hochladen grob auf ca.
1600–2000px verkleinern (z. B. squoosh.app), damit die Seite nicht
unnötig langsam lädt.

### Schriften (selbst gehostet)

`assets/fonts/fonts.css` + `assets/fonts/*.woff2` statt Nachladen von
`fonts.googleapis.com`/`fonts.gstatic.com`. Grund: Google Fonts vom CDN
einzubinden überträgt die Besucher-IP an Google-Server, was
datenschutzrechtlich in Deutschland seit einem Urteil des LG München I
(2022) als heikel gilt. Dateien stammen von
[Fontsource](https://fontsource.org), nur Latin-Subset (deckt deutsche
Umlaute ä/ö/ü/ß ab) und nur die tatsächlich genutzten Schriftschnitte
(Oswald 500/600/700, Source Sans 3 400/600/700) – zusammen nur ca.
100 KB.

### PDFs / Downloads

Liegen unter `assets/docs/`, z. B. `assets/docs/satzung-2025.pdf` oder
`assets/docs/mitgliedsantrag-foerderverein.pdf`. Dateiname muss exakt
passen.

## Kontaktformular & Datenschutz-relevantes

### Kontaktformular (`kontakt.html`)

Nutzt [Formspree](https://formspree.io) (Form-ID `mwleoorw`) für den
Versand, da GitHub Pages kein PHP/Server-Backend hat. Das `<form>`-Tag
hat zusätzlich `action`/`method` als echten HTML-Fallback gesetzt, falls
das Formspree-AJAX-Skript (von `unpkg.com` nachgeladen) mal nicht lädt
(Adblocker, langsames Netz) – dann funktioniert der Versand trotzdem,
nur ohne die schöne Inline-Erfolgsmeldung.

### GoatCounter – aktiv

Einziges Analytics-/Tracking-Tool der Website (Google Analytics und
später auch das Google-Ads-Conversion-Tracking samt Cookie-Banner wurden
entfernt, siehe Git-Historie). Die Website setzt dadurch keine Cookies und
braucht keinen Cookie-Banner. Eingebunden per Script-Tag in
`_layouts/default.html`
(`data-goatcounter="https://stats.tsv-eppstein-badminton.de/count"`), lädt
bei **jedem** Seitenaufruf ohne Cookie-Hinweis, da cookielos und ohne
personenbezogene Kennungen – daher keine Einwilligungspflicht nach § 25
TDDDG. `stats.tsv-eppstein-badminton.de` ist eine per CNAME eingerichtete
Custom Domain auf den GoatCounter-Account `fv-badminton.goatcounter.com`
(reine Vanity-Domain, kein Adblocker-Umgehungsmechanismus – das
`count.js`-Script selbst lädt weiterhin von `gc.zgo.at`). Dashboard
weiterhin auch unter https://fv-badminton.goatcounter.com erreichbar.
Dokumentiert in `datenschutz.html` unter "4. Analyse-Tools".

### Impressum & Datenschutzerklärung

- **Impressum:** nennt beide vertretungsberechtigten Vorstandsmitglieder
  (§ 5 DDG verlangt das bei einem Verein zwingend, lässt sich nicht
  durch die bloße Vereinsnennung ersetzen).
- **Datenschutzerklärung:** "Verantwortliche Stelle" ist der **Verein**
  (Förderverein Badminton in Eppstein e.V.), nicht eine Einzelperson –
  nach Art. 4 Nr. 7 DSGVO korrekt so, und datenschutzfreundlicher als
  eine Privatperson zu nennen. Wurde bewusst gekürzt (redundanter
  "Auf einen Blick"-Abschnitt sowie nicht-anwendbare generische
  Cookie-/SSL-Erklärungen entfernt) – alle Pflichtangaben (Rechte,
  Auftragsverarbeiter GitHub/Formspree mit Details) sind erhalten.
- Beide Seiten haben `noindex: true` + `sitemap: false` im Front
  Matter, tauchen also nicht in Google-Suchergebnissen auf, bleiben aber
  normal erreichbar (Impressumspflicht verlangt Erreichbarkeit, nicht
  Auffindbarkeit über Suchmaschinen).

## SEO

Zwei Plugins aktiv (in `_config.yml`, auf GitHub Pages ohne Gemfile
nutzbar):

- **`jekyll-sitemap`** – erzeugt automatisch `sitemap.xml`, schließt
  Seiten mit `sitemap: false` aus (siehe oben).
- **`jekyll-seo-tag`** – der `{% seo %}`-Tag in `_layouts/default.html`
  generiert Meta-Description, kanonische URL, Open-Graph-/Twitter-Card-Tags
  sowie ein generisches `WebSite`-JSON-LD-Schema. `<title>` wird bewusst
  NICHT vom Plugin erzeugt (`{% seo title=false %}`), sondern per eigener
  Liquid-Logik im Layout, damit auf jeder Seite automatisch
  `"<page.title> – <site.title>"` entsteht statt der vom Plugin
  bevorzugten Schreibweise mit Pipe-Trenner. Nutzt `page.title`/
  `page.description` sowie `title`, `description`, `logo`, `lang`,
  `locale` aus `_config.yml`. `lang`/`locale` explizit auf `de`/`de_DE`
  gesetzt – ohne das würde das Plugin für `og:locale` fälschlich auf
  `en_US` zurückfallen (Standardwert, unabhängig vom `<html lang="de">`
  im Layout).
- **`_includes/schema-sportsclub.html`** – zusätzliches, manuell
  gepflegtes JSON-LD-Schema (`schema.org/SportsClub`) ergänzend zum
  generischen `WebSite`-Schema von `jekyll-seo-tag`: Vereinsadresse,
  tatsächliche Trainingshalle (Isenachsporthalle) samt Trainingszeiten
  und Sportart, maschinenlesbar für ein mögliches
  Local-/Öffnungszeiten-Snippet bei Google. Trainingszeiten hier bewusst
  redundant zu `_includes/sidebar-trainingszeiten.html` gepflegt (keine
  gemeinsame Datenquelle, um das Datenmodell nicht zu vergrößern) – bei
  Änderung der Zeiten an beiden Stellen anpassen.

`url` + `baseurl` in `_config.yml` sind auf die aktuelle Domain gesetzt;
bei Domain-Wechsel hier anpassen (bei eigener Domain an der Wurzel immer
`baseurl: ""`, nicht `"/"`).

### IndexNow (Bing)

Bing nimmt neue und geänderte Seiten am schnellsten über
[IndexNow](https://www.indexnow.org/) auf. Dafür gibt es zwei Teile:

- **Schlüsseldatei** `a9b5289dcc7bf0dd16c7fb3bfdcd6fa9.txt` im Repo-Root.
  Inhalt ist nur der Schlüssel selbst. Die Datei muss live unter
  `https://tsv-eppstein-badminton.de/<schlüssel>.txt` erreichbar bleiben,
  also nicht löschen oder umbenennen. Der Schlüssel ist nicht geheim.
- **GitHub Action** `.github/workflows/indexnow.yml`. Sie läuft nach
  jedem Push auf `main`, wartet auf den fertigen GitHub-Pages-Build und
  meldet dann die betroffenen URLs an `api.indexnow.org`. Neue oder
  geänderte News-Posts melden zusätzlich Startseite und `news.html`,
  Änderungen an `_layouts/`, `_includes/`, `_config.yml` oder an
  nicht eigens zugeordneten `_data/`-Dateien melden alle URLs der
  Sitemap. Reine Asset-Änderungen melden nichts. Manuell gestartet
  (Actions, IndexNow, Run workflow) meldet sie alle URLs der Sitemap.

Neue Seiten oder `_data/`-Dateien, die nur auf bestimmten Seiten
erscheinen, bei Bedarf im `case`-Block der Action ergänzen. Wird der
Schlüssel gewechselt, Datei und `KEY` in der Action gemeinsam ändern.

### Canonical-/Duplicate-Content-Fix (`_config.yml` → `defaults`)

Der globale `permalink:`-Wert in `_config.yml` ist eigentlich nur für
News-Posts gedacht, wirkt über Jekylls `permalink_style` aber ungewollt
auch auf normale Seiten: `page.url` wird dadurch OHNE `.html` berechnet
(z. B. `/kontakt` statt `/kontakt.html`), obwohl die tatsächlich
ausgelieferte Datei weiterhin `kontakt.html` heißt und ausnahmslos jeder
interne Link im Menü/Footer/Seiteninhalt auf die `.html`-Variante zeigt.
Das führte dazu, dass Canonical-Tag, `og:url` und `sitemap.xml` auf die
`.html`-lose URL zeigten – im Widerspruch zur kompletten internen
Verlinkung und damit klassischer doppelter Content (beide Varianten
lieferten identischen Inhalt mit Status 200). Fix: ein `defaults:`-Block
in `_config.yml` (Scope `type: "pages"`) erzwingt `page.url` für normale
Seiten explizit auf Basisname + tatsächliche Dateiendung (`:output_ext`
statt hart `.html`, damit von `jekyll-sitemap` automatisch erzeugte
Seiten wie `robots.txt`/`sitemap.xml` ihre eigene Endung behalten).
Betrifft nur normale Seiten – News-Posts haben ihr eigenes
Permalink-Schema (siehe oben) und sind hier bewusst ausgeschlossen.

## Hosting & Domain

- **GitHub Pages**, Custom Domain über die `CNAME`-Datei im Repo-Root
  (aktuell `tsv-eppstein-badminton.de`, Root-Domain).
- **DNS bei Netcup:** A-Records (Apex) auf die vier GitHub-Pages-IPs
  (`185.199.108–111.153`), CNAME für `www` auf
  `forderverein-badminton-in-eppstein-e-v.github.io`.
- **GitHub Pages Build-Limit:** ca. 10 Builds/Stunde (Soft-Limit) –
  betrifft nicht die Anzahl der Commits, sondern wie oft die Seite neu
  gebaut wird. Bei mehreren zusammengehörigen Änderungen daher idealerweise
  in einem Rutsch pushen statt einzeln über die Stunde verteilt.
- **404-Seite** (`404.html`) im Vereinsdesign statt GitHub Pages'
  Standard-Fehlerseite, wird automatisch für alle ungültigen URLs
  ausgeliefert.

## Workflow für Änderungen (für Claude / neue Chats)

Gilt für **Claude-Chat-Sessions ohne direkten Repo-/Git-Zugriff** (Zugriff
nur über die GitHub-API bzw. `raw.githubusercontent.com`, s. u.). Für
**Claude-Code-Sessions mit Git-Zugriff** gilt stattdessen der Workflow aus
`CLAUDE.md` im Repo-Root (eigener `claude/...`-Branch, danach direkt nach
`main` mergen und pushen statt Pull Request, kein Pull-Request-Workflow).

1. **Aktuellen Stand immer live vom Repo holen**, nie auf alte
   Chat-Historie verlassen – über `raw.githubusercontent.com` (einzelne
   Dateien) oder, falls ein GitHub-Token mit Leserechten übergeben
   wurde, über die authentifizierte API (`api.github.com`, 5.000 statt
   60 Anfragen/Stunde, wichtig für die komplette Dateiliste via
   `git/trees`).
2. **Jede nicht-triviale Änderung lokal mit echtem `jekyll build`
   testen** (siehe "Lokal testen" oben), bevor sie ausgeliefert wird.
3. **Falls ein Token mit Schreibrechten (Contents: Read & Write)
   übergeben wurde:** nach erfolgreichem Test direkt per Contents-API
   pushen (`PUT /repos/.../contents/<pfad>`), Commit-Link mitteilen.
   **Danach über die API gegenverifizieren** (`GET` über
   `api.github.com`, **nicht** über `raw.githubusercontent.com` – das
   cached teils einige Minuten und zeigt sonst fälschlich einen alten
   Stand).
4. **Ohne Schreib-Token:** fertige Dateien zum manuellen Hochladen
   bereitstellen.
5. Token gilt jeweils nur für die aktuelle Sandbox-Sitzung, muss in
   jedem neuen Chat erneut übergeben werden.

## Wöchentlicher Spielergebnis-Check (Claude-Routine)

Eine geplante Claude-Code-Routine ("TSV Eppstein Badminton -
Ergebnischeck", montags) holt die Ligaergebnisse der Woche und legt
daraus einen News-Post in `_posts/` an. Außerdem schreibt sie bei jedem
Lauf `_data/spiele.yml` neu (kommende Ligaspiele für die
Terminliste, immer mit Commit, siehe "Termine & News auf der
Startseite"). Der Prompt der Routine wird in
claude.ai bei den geplanten Tasks gepflegt, nicht hier im Repo.

- **Datenquelle:** Badhub-Datenpartner-API
  (`https://badhub.de/api/partner/v1`, Doku unter `/docs`). Zugang von
  Badhub auf den Verein (Badhub-ID 1192) beschränkt, Scopes
  `spielbetrieb`, `mannschaften`, `struktur`, `vereine`; Limit 10
  Anfragen/Minute, 500/Tag.
- **Schlüssel:** liegt ausschließlich als *Network secret* (Host
  `badhub.de`) in der Cloud-Umgebung der Routine. Der Proxy hängt den
  Header `Authorization: Bearer ...` an; der Schlüssel steht weder im
  Repo noch in Umgebungsvariablen und gehört auch nicht hierher.
- Die badhub.de-Webseiten selbst werden nicht mehr abgerufen (seit
  Dezember 2026 hinter einer Cloudflare-Prüfung).

## Bekannte offene Punkte

- Bilder für `laenderspiele` und `strohhutfest` in der Galerie
  (`_data/gallery.yml`)
