/**
 * Spielfigur: Position, weiche Geschwindigkeit, Blickrichtung, Laufanimation.
 */
(function (PE) {
  class Player {
    constructor(config, x = 0, y = 0) {
      this.cfg = config;
      this.x = x;
      this.y = y;
      this.vx = 0;
      this.vy = 0;
      this.facing = Math.PI / 2; // blickt anfangs nach unten
      this.walkPhase = 0;
      this.radius = config.radius;
    }

    update(dt, dir, world) {
      const c = this.cfg;
      // Exponentielle Glättung: framerate-unabhängig, daher flüssig auf 60/120/144 Hz.
      const k = 1 - Math.exp(-c.acceleration * dt);
      this.vx += (dir.x * c.speed - this.vx) * k;
      this.vy += (dir.y * c.speed - this.vy) * k;

      this.x += this.vx * dt;
      this.y += this.vy * dt;
      world.resolve(this);

      const speed = Math.hypot(this.vx, this.vy);
      if (speed > 12) {
        const target = Math.atan2(this.vy, this.vx);
        let diff = target - this.facing;
        diff = Math.atan2(Math.sin(diff), Math.cos(diff)); // kürzester Drehweg
        this.facing += diff * (1 - Math.exp(-c.turnSpeed * dt));
        this.walkPhase += speed * dt * 0.07;
      }
    }

    get speed() { return Math.hypot(this.vx, this.vy); }
  }

  PE.Player = Player;
})(window.PE);
