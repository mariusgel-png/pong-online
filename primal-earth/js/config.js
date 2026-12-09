/**
 * PRIMAL EARTH – zentrale Einstellungen.
 * Alle Zahlen, die man später balancieren will, stehen hier.
 */
window.PE = window.PE || {};

PE.config = {
  player: {
    speed: 170,        // Weltlaufgeschwindigkeit (Einheiten/Sekunde)
    acceleration: 12,  // Höher = direkteres Anlaufen/Abbremsen
    turnSpeed: 14,     // Wie schnell sich die Figur zur Laufrichtung dreht
    radius: 14,
  },
  world: {
    islandRadius: 260,
    palm: { x: 70, y: -50, radius: 12 },
  },
  render: {
    viewSize: 640,     // Sichtbare Welteinheiten an der kürzeren Bildschirmseite
    cameraFollow: 6,   // Höher = straffere Kamera
  },
  joystick: {
    maxDistance: 50,   // Maximaler Knauf-Ausschlag in Pixeln
    deadZone: 0.12,
  },
  colors: {
    water: '#2b86c5',
    shallow: '#4aa8dc',
    foam: '#ffffff',
    sand: '#ecd9a0',
    grass: '#6cbf4f',
    grassDark: '#58a840',
    shadow: 'rgba(0, 0, 0, 0.18)',
    palmLeafA: '#2f9e4f',
    palmLeafB: '#40b95f',
    trunk: '#7a4a28',
    coconut: '#5a3519',
    fur: '#a8703a',
    furSpot: '#7e4f26',
    skin: '#f0b27a',
    hair: '#3b2a20',
    foot: '#7a4b2a',
    club: '#8a5a2b',
  },
};
