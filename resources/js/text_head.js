const fullText = "ridiculousparrot";

let t = 0;
let cursorVisible = true;

function animateTitle() {
  t += 0.064;

  const wave1 = Math.sin(t);
  const wave2 = Math.sin(t * 0.45) * 0.22;

  const combined = (wave1 + wave2 + 1.22) / 2.22;

  const smooth = Math.pow(combined, 1.7);

  const size = Math.floor(smooth * fullText.length);

  const visibleText = fullText.slice(0, Math.max(1, size));

  // cursor piscando
  cursorVisible = !cursorVisible;

  document.title = visibleText + (cursorVisible ? "_" : " ");

  requestAnimationFrame(animateTitle);
}

animateTitle();
