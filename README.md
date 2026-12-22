# Gersthofisch – Website

Neue statische Website für **Gersthofisch**, Fischrestaurant am Gersthofermarkt (Stand 3), 1190 Wien.
Inhalte (Philosophie, Speisekarte mit Preisen, Adresse, Telefon, Fotos) wurden aus dem Backup der
alten WordPress-Site (Stand 2019) übernommen.

## Struktur

```
index.html        Startseite (Hero, Philosophie, Spezialitäten, Video, Galerie, Kontakt + Karte)
speisekarte.html  Komplette Speisekarte (Getränke + Speisen mit Preisen)
css/style.css     Stylesheet (kein Framework, reines CSS)
js/main.js        Nav, Scroll-Animationen, Lightbox, Kontaktformular (mailto)
img/              Optimierten Bilder aus dem Backup
vercel.json       Vercel-Konfiguration (clean URLs)
```

## Deployment (Vercel)

Die Site ist komplett statisch – kein Build-Schritt nötig.

```bash
npx vercel deploy --prod
```

Oder per GitHub-Integration: dieses Repo mit Vercel verbinden, Framework-Presets „Other“,
kein Build-Befehl, Output-Ordner `.`.

## Domain

In Vercel unter *Settings → Domains* `gersthofisch.at` hinzufügen. DNS:
- A-Record `@` → `76.76.21.21`
- CNAME `www` → `cname.vercel-dns.com`

## Hinweis / Todo

- **Öffnungszeiten** im alten Backup waren Demo-Werte des WordPress-Themes – bitte echte
  Öffnungszeiten nachtragen (`index.html`, Abschnitt „Öffnungszeiten“).
- **E-Mail-Adresse** im Kontaktformular ist Platzhalter `office@gersthofisch.at` – bitte anpassen
  (`js/main.js`).
- **Preise** stammen aus dem Backup von 2019 – bitte auf Aktualität prüfen.
