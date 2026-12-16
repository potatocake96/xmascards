(() => {
  const opener = document.getElementById("opener");
  const message = document.getElementById("message");
  const frame = document.getElementById("photo-frame");
  const photo = document.getElementById("photo");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let closed = false;
  let startTimer, safetyTimer, endTimer;
  function reveal(focus = false) {
    if (closed) return;
    closed = true;
    clearTimeout(startTimer);
    clearTimeout(safetyTimer);
    clearTimeout(endTimer);
    opener.hidden = true;
    document.body.classList.remove("intro-playing");
    if (!reduced.matches) document.body.classList.add("revealed");
    if (focus) message.focus();
  }
  document.getElementById("skip").addEventListener("click", () => reveal(true));
  frame.addEventListener("animationend", () => reveal());
  opener.hidden = false;
  document.body.classList.add("intro-playing");
  function start() {
    if (closed) return;
    clearTimeout(safetyTimer);
    startTimer = setTimeout(() => {
      if (reduced.matches) return reveal();
      frame.classList.add("leaving");
      endTimer = setTimeout(reveal, 1150);
    }, reduced.matches ? 1200 : 2200);
  }
  safetyTimer = setTimeout(reveal, 6500);
  if (photo.complete) {
    if (photo.naturalWidth) start(); else reveal();
  } else {
    photo.addEventListener("load", start, {once:true});
    photo.addEventListener("error", () => reveal(), {once:true});
  }
})();
