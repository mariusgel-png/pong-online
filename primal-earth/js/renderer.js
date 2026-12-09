/**
 * Zeichnet alles im flachen 2D-Stil aus der Vogelperspektive.
 * Neue Objekte: eigene draw…-Methode ergänzen und in render() aufrufen.
 */
(function (PE) {
  class Renderer {
    constructor(canvas, config, colors) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.cfg = config;
      this.col = colors;
      this.cam = { x: 0, y: 0 };
      this.w = 0;
      this.h = 0;
      this.dpr = 1;
      this.scale = 1;
      this.resize();
      window.addEventListener('resize', () => this.resize());
    }

    resize() {
      this.dpr = Math.min(window.devicePixelRatio || 1, 3);
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.canvas.width = Math.round(this.w * this.dpr);
      this.canvas.height = Math.round(this.h * this.dpr);
      this.scale = Math.min(this.w, this.h) / this.cfg.viewSize;
    }

    render(world, player, time, dt) {
      const { ctx, col } = this;

      // Kamera folgt weich
      const k = 1 - Math.exp(-this.cfg.cameraFollow * dt);
      this.cam.x += (player.x - this.cam.x) * k;
      this.cam.y += (player.y - this.cam.y) * k;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = col.water;
      ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

      const s = this.dpr * this.scale;
      ctx.setTransform(
        s, 0, 0, s,
        (this.w / 2) * this.dpr - this.cam.x * s,
        (this.h / 2) * this.dpr - this.cam.y * s
      );

      this.drawWater(world, time);
      this.drawIsland(world);
      this.drawPalm(world.palm, time);
      this.drawPlayer(player);
    }

    blobPath(world, factor) {
      const ctx = this.ctx;
      const steps = 120;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const r = world.radiusAt(a) * factor;
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r;
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.closePath();
    }

    drawWater(world, time) {
      const { ctx, col } = this;
      ctx.fillStyle = col.shallow;
      this.blobPath(world, 1.12);
      ctx.fill();

      // Wellenringe, die sich vom Ufer weg ausbreiten
      ctx.strokeStyle = col.foam;
      ctx.lineWidth = 3;
      for (let i = 0; i < 3; i++) {
        const t = (time * 0.12 + i / 3) % 1;
        ctx.globalAlpha = (1 - t) * 0.4;
        this.blobPath(world, 1.1 + t * 0.5);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    drawIsland(world) {
      const { ctx, col } = this;
      ctx.fillStyle = col.sand;
      this.blobPath(world, 1);
      ctx.fill();
      ctx.fillStyle = col.grass;
      this.blobPath(world, 0.84);
      ctx.fill();

      // Zwei flache Grasflecken als Akzent
      ctx.fillStyle = col.grassDark;
      ctx.beginPath(); ctx.ellipse(-90, 60, 38, 22, 0.4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(-20, -110, 26, 15, -0.3, 0, Math.PI * 2); ctx.fill();
    }

    drawPalm(palm, time) {
      const { ctx, col } = this;
      ctx.save();
      ctx.translate(palm.x, palm.y);

      ctx.fillStyle = col.shadow;
      ctx.beginPath(); ctx.arc(8, 10, 62, 0, Math.PI * 2); ctx.fill();

      const leaves = 8;
      for (let i = 0; i < leaves; i++) {
        const sway = Math.sin(time * 1.3 + i) * 0.03;
        ctx.save();
        ctx.rotate((i / leaves) * Math.PI * 2 + sway);
        ctx.fillStyle = i % 2 ? col.palmLeafA : col.palmLeafB;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(38, -20, 78, 0);
        ctx.quadraticCurveTo(38, 14, 0, 0);
        ctx.fill();
        ctx.restore();
      }

      ctx.fillStyle = col.trunk;
      ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = col.coconut;
      for (let i = 0; i < 3; i++) {
        const a = i * 2.1 + 0.5;
        ctx.beginPath(); ctx.arc(Math.cos(a) * 8, Math.sin(a) * 8, 4.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    drawPlayer(p) {
      const { ctx, col } = this;
      ctx.save();
      ctx.translate(p.x, p.y);

      ctx.fillStyle = col.shadow;
      ctx.beginPath(); ctx.ellipse(2, 4, 17, 15, 0, 0, Math.PI * 2); ctx.fill();

      ctx.rotate(p.facing); // ab hier zeigt +x nach vorn
      const step = Math.sin(p.walkPhase) * 5 * Math.min(p.speed / 100, 1);

      // Füße
      ctx.fillStyle = col.foot;
      ctx.beginPath(); ctx.arc(step, -6, 4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(-step, 6, 4, 0, Math.PI * 2); ctx.fill();

      // Keule (rechte Hand)
      ctx.strokeStyle = col.club;
      ctx.lineCap = 'round';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(2, 12); ctx.lineTo(16, 15); ctx.stroke();
      ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(15, 15); ctx.lineTo(19, 16); ctx.stroke();

      // Fell-Tunika
      ctx.fillStyle = col.fur;
      ctx.beginPath(); ctx.ellipse(0, 0, 9, 13, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = col.furSpot;
      ctx.beginPath(); ctx.arc(-3, -4, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(-1, 5, 2.6, 0, Math.PI * 2); ctx.fill();

      // Arme
      ctx.fillStyle = col.skin;
      ctx.beginPath(); ctx.arc(2 + step * 0.3, -12, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(2 - step * 0.3, 12, 4.5, 0, Math.PI * 2); ctx.fill();

      // Kopf: Haare mit sichtbarer Stirn nach vorn
      ctx.fillStyle = col.hair;
      ctx.beginPath(); ctx.arc(1, 0, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = col.skin;
      ctx.beginPath(); ctx.arc(1, 0, 9, -0.8, 0.8); ctx.closePath(); ctx.fill();

      ctx.restore();
    }
  }

  PE.Renderer = Renderer;
})(window.PE);
