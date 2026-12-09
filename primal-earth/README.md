# PRIMAL EARTH

Minimaler Browsergame-Prototyp: eine kleine Insel, eine Palme, eine Steinzeitfigur.
2D-Flat-Style, Ansicht von oben. Reines HTML, CSS und JavaScript – kein Build-Schritt.

## Starten

`index.html` im Browser öffnen. Alternativ mit lokalem Server:

```bash
python3 -m http.server 8000
```

## Steuerung

| Gerät | Eingabe |
|-------|---------|
| PC | WASD oder Pfeiltasten |
| Handy / Tablet | Finger irgendwo auf den Bildschirm legen und ziehen (virtueller Joystick) |

Die Erkennung ist automatisch: Das Spiel wechselt zum zuletzt benutzten Gerät.

## Struktur

```
index.html        Seite und Script-Reihenfolge
css/style.css     Layout, Joystick, Hinweis
js/config.js      Alle Zahlen und Farben an einem Ort
js/input.js       Tastatur + Touch-Joystick -> ein Bewegungsvektor
js/world.js       Inselform, Palme, Kollisionen
js/player.js      Bewegung, Blickrichtung, Laufanimation
js/renderer.js    Alles Zeichnen (Canvas 2D)
js/main.js        Spielschleife
```

Neue Features: Daten und Regeln in `world.js`/neue Module, Darstellung in `renderer.js`,
Werte in `config.js`.

## Veröffentlichen auf GitHub Pages

1. Repository anlegen und den Ordnerinhalt pushen.
2. *Settings → Pages → Deploy from a branch → `main` / `(root)*`.
3. Das Spiel liegt unter `https://<name>.github.io/<repo>/`.

## Lizenz

MIT – siehe `LICENSE`.
