/**
 * Einstiegspunkt: verdrahtet Module und betreibt die Spielschleife.
 */
(function (PE) {
  const cfg = PE.config;
  const canvas = document.getElementById('game');
  const hint = document.getElementById('hint');

  const input = new PE.Input(canvas, document.getElementById('joystick'), cfg.joystick);
  const world = new PE.World(cfg.world);
  const player = new PE.Player(cfg.player, 0, 40);
  const renderer = new PE.Renderer(canvas, cfg.render, cfg.colors);

  // Hinweis ausblenden, sobald gespielt wird
  input.onFirstInput = () => setTimeout(() => hint.classList.add('hidden'), 2500);

  let last = performance.now();
  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05); // Schutz bei Tab-Wechsel
    last = now;

    player.update(dt, input.getVector(), world);
    renderer.render(world, player, now / 1000, dt);

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})(window.PE);
