/**
 * Einheitliche Eingabe. Liefert über getVector() immer {x, y} mit Länge <= 1,
 * egal ob Tastatur oder Touch-Joystick benutzt wird.
 * Erkennung: Beim Start per (pointer: coarse), danach automatisch
 * zum zuletzt benutzten Gerät (Touch oder Tastatur).
 */
(function (PE) {
  const KEYS = {
    KeyW: 'up', ArrowUp: 'up',
    KeyS: 'down', ArrowDown: 'down',
    KeyA: 'left', ArrowLeft: 'left',
    KeyD: 'right', ArrowRight: 'right',
  };

  class Input {
    constructor(canvas, joystickEl, config) {
      this.canvas = canvas;
      this.cfg = config;
      this.pressed = { up: false, down: false, left: false, right: false };
      this.stick = { x: 0, y: 0 };
      this.touchId = null;
      this.origin = { x: 0, y: 0 };
      this.joystickEl = joystickEl;
      this.knobEl = joystickEl.querySelector('.joystick-knob');
      this.onFirstInput = null;

      this.setMode(window.matchMedia('(pointer: coarse)').matches ? 'touch' : 'keyboard');
      this.bindKeyboard();
      this.bindTouch();
    }

    setMode(mode) {
      this.mode = mode;
      document.body.dataset.input = mode;
    }

    bindKeyboard() {
      window.addEventListener('keydown', (e) => {
        const dir = KEYS[e.code];
        if (!dir) return;
        e.preventDefault();
        this.pressed[dir] = true;
        if (this.mode !== 'keyboard') this.setMode('keyboard');
        this.notify();
      });
      window.addEventListener('keyup', (e) => {
        const dir = KEYS[e.code];
        if (dir) this.pressed[dir] = false;
      });
      window.addEventListener('blur', () => {
        for (const k in this.pressed) this.pressed[k] = false;
      });
    }

    bindTouch() {
      const c = this.canvas;
      c.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' || this.touchId !== null) return;
        this.touchId = e.pointerId;
        c.setPointerCapture(e.pointerId);
        this.origin = { x: e.clientX, y: e.clientY };
        this.joystickEl.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        this.joystickEl.classList.add('active');
        if (this.mode !== 'touch') this.setMode('touch');
        this.notify();
      });
      c.addEventListener('pointermove', (e) => {
        if (e.pointerId !== this.touchId) return;
        const max = this.cfg.maxDistance;
        let dx = e.clientX - this.origin.x;
        let dy = e.clientY - this.origin.y;
        const len = Math.hypot(dx, dy);
        if (len > max) { dx = (dx / len) * max; dy = (dy / len) * max; }
        this.knobEl.style.transform = `translate(${dx}px, ${dy}px)`;
        const mag = Math.min(len / max, 1);
        this.stick = mag < this.cfg.deadZone
          ? { x: 0, y: 0 }
          : { x: (dx / (len || 1)) * mag, y: (dy / (len || 1)) * mag };
      });
      const end = (e) => {
        if (e.pointerId !== this.touchId) return;
        this.touchId = null;
        this.stick = { x: 0, y: 0 };
        this.knobEl.style.transform = 'translate(0, 0)';
        this.joystickEl.classList.remove('active');
      };
      c.addEventListener('pointerup', end);
      c.addEventListener('pointercancel', end);
      c.addEventListener('contextmenu', (e) => e.preventDefault());
    }

    notify() {
      if (this.onFirstInput) { this.onFirstInput(); this.onFirstInput = null; }
    }

    /** Bewegungsvektor, Länge <= 1. */
    getVector() {
      let x = this.stick.x;
      let y = this.stick.y;
      const p = this.pressed;
      x += (p.right ? 1 : 0) - (p.left ? 1 : 0);
      y += (p.down ? 1 : 0) - (p.up ? 1 : 0);
      const len = Math.hypot(x, y);
      return len > 1 ? { x: x / len, y: y / len } : { x, y };
    }
  }

  PE.Input = Input;
})(window.PE);
