# NordWeb Studio

Deutschsprachige Website von NordWeb Studio. Die Seite stellt die vier aktiven Fiverr-Leistungen vor und verlinkt direkt auf das Profil und die Gigs.

Live: [https://nordweb-studio.de](https://nordweb-studio.de)

## Lokal starten

Es wird kein Build-Schritt benötigt. Statische Dateien aus diesem Ordner ausliefern:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Danach im Browser öffnen: [http://127.0.0.1:4173](http://127.0.0.1:4173)

## GitHub Pages

Die Seite ist für GitHub Pages mit der Custom Domain `nordweb-studio.de` vorbereitet. Im Site-Root liegen `CNAME`, `robots.txt` und `sitemap.xml`. `index.html` ist der Einstieg.

## Inhalt

- Sticky Navigation mit Logo, Ankerlinks und Fiverr-CTA
- Hero mit Positionierung, Sprach- und Kiel-Hinweis
- Warum NordWeb Studio
- Leistungen und Fiverr-Pakete mit den originalen Gig-Grafiken
- Ablauf in vier Schritten
- FAQ
- Abschluss-CTA
- Impressum und Datenschutzerklärung

## Hinweise

- Alle Fiverr-Links öffnen in einem neuen Tab mit `rel="noopener noreferrer"`.
- Schriftarten liegen lokal unter `fonts/`.
- Es gibt keine erfundenen Testimonials, Bewertungen oder Kundenzahlen.
