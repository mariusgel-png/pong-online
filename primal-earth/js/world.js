/**
 * Spielwelt: Inselform, Palme, Kollisionen.
 * Enthält keinerlei Zeichencode – nur Daten und Regeln.
 */
(function (PE) {
  class World {
    constructor(config) {
      this.islandRadius = config.islandRadius;
      this.palm = { ...config.palm };
    }

    /** Inselradius in Richtung `angle` – leicht unregelmäßig, damit sie organisch wirkt. */
    radiusAt(angle) {
      return this.islandRadius * (
        1 +
        0.05 * Math.sin(3 * angle + 1) +
        0.035 * Math.sin(5 * angle + 2.3) +
        0.02 * Math.sin(2 * angle)
      );
    }

    /** Hält eine Entität (x, y, radius) auf der Insel und schiebt sie aus Hindernissen. */
    resolve(e) {
      // Palmenstamm
      const dx = e.x - this.palm.x;
      const dy = e.y - this.palm.y;
      const d = Math.hypot(dx, dy);
      const min = this.palm.radius + e.radius;
      if (d < min) {
        const nx = d > 0 ? dx / d : 1;
        const ny = d > 0 ? dy / d : 0;
        e.x = this.palm.x + nx * min;
        e.y = this.palm.y + ny * min;
      }

      // Inselrand (Wasser ist nicht betretbar)
      const dist = Math.hypot(e.x, e.y);
      const limit = this.radiusAt(Math.atan2(e.y, e.x)) - e.radius;
      if (dist > limit) {
        e.x = (e.x / dist) * limit;
        e.y = (e.y / dist) * limit;
      }
    }
  }

  PE.World = World;
})(window.PE);
