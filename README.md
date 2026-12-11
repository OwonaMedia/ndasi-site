# ndasi-site

Quellstand der statischen Website **ndasi.com** (OVH-Webspace). Der Repo-Wurzelordner entspricht dem Web-Root (`/www/` auf dem OVH-Space).

## Arbeitsweise

- Änderungen immer als Branch + Pull Request, kein direkter Push auf `main`, kein Merge ohne Freigabe von Firmin.
- **Deploy = FTP-Upload auf den OVH-Webspace, nur nach ausdrücklichem Go von Firmin.** Zugangsdaten stehen ausschließlich auf dem Contabo-Server in `/opt/ndasi-content/.env` (`NDASI_OVH_FTP_*`) und gehören nie in dieses Repo.
- Speicherlimit des Webspace: 100 MB – keine schweren Medien ergänzen; vorhandene Bilder wiederverwenden, große Medien ggf. über `owonamedia.de/covers/ndasi` ausliefern.
- Vor jedem Upload: Backup des Live-Stands (FTP-Spiegelung) unter `/root/backups/` auf dem Server.

## Bewusst nicht im Repo (siehe `.gitignore`)

Dateien mit Zugangsdaten, personenbezogenen Daten oder Laufzeitdaten bleiben nur auf dem Server/Webspace:

- `ndasi_config.contabo.php`, `ndasi_messenger_config.php` (Zugangsdaten)
- Einmalige Wartungs-/Fix-Skripte mit eingebetteten Zugangsdaten (`fix-*.php`, `generate-*.php`, `run-blog-generator.sh` u. a.)
- `newsletter_subscribers.json`, Log-Dateien (`*_log.txt`, `email_log.txt`), `messenger_sessions/`

Diese Dateien existieren live weiterhin; sie werden nur nicht versioniert.

## Product Explorer

Die Produkt-Interaktion (Hover-Liste mit cursorfolgender Bildvorschau + Slide-over-Detailpanel mit Hintergrund-Blur) liegt zentral in:

- `assets/products.js` – Produktdaten (EN/FR: Namen, Preise, Specs, Bilder)
- `assets/product-explorer.css` – Styles
- `assets/product-explorer.js` – Logik (Vanilla JS, keine Abhängigkeiten)

Eingebunden auf: `index.html`, `index-fr.html`, `products.html`, `products-fr.html`, `cseb-blocks.html`.
Produktpflege erfolgt nur in `assets/products.js` und wirkt dann auf allen Seiten.

## Bekannte Lücke: Mediendateien

Dieses Repo enthält aktuell nur die Textdateien der Site. Die 33 Mediendateien (Bilder, ca. 22,6 MB) fehlen, weil sie über die GitHub-API nicht byte-genau übertragen werden können – dafür ist ein einmaliger echter Git-Push nötig. Die Dateien sind live auf dem Webspace vorhanden und zusätzlich in der Server-Spiegelung auf dem Contabo-Server gesichert; die Site läuft also unverändert weiter, nur die Versionierung der Medien steht noch aus.
