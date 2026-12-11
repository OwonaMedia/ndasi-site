(function () {
  var nodes = document.querySelectorAll("video[data-ndasi-hero]");
  if (!nodes.length) return;

  var reduce = false;
  try {
    reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) { /* Poster bleibt. */ }
  var saveData = false;
  try {
    saveData = !!(navigator.connection && navigator.connection.saveData);
  } catch (e2) { /* ignorieren */ }

  function markFallback(video) {
    var box = video.closest(".ndasi-hero-media");
    if (box) box.classList.add("is-fallback");
  }

  if (reduce || saveData) {
    nodes.forEach(function (video) {
      video.removeAttribute("autoplay");
      markFallback(video);
      video.remove();
    });
    return;
  }

  var playing = [];
  var MAX = 2;

  function drop(video) {
    playing = playing.filter(function (item) { return item !== video; });
  }

  function pause(video) {
    try { video.pause(); } catch (e) { /* schon weg */ }
    drop(video);
  }

  function arm(video) {
    if (video.getAttribute("data-hero-armed") === "1") return;
    video.querySelectorAll("source[data-src]").forEach(function (source) {
      var url = source.getAttribute("data-src");
      if (url && !source.getAttribute("src")) source.setAttribute("src", url);
    });
    if (video.getAttribute("data-ndasi-hero") === "featured") video.preload = "metadata";
    video.load();
    video.setAttribute("data-hero-armed", "1");
  }

  function play(video) {
    video.muted = true;
    video.defaultMuted = true;
    arm(video);
    if (playing.indexOf(video) === -1) {
      while (playing.length >= MAX) pause(playing[0]);
      playing.push(video);
    }
    var pending = video.play();
    if (pending && typeof pending.catch === "function") {
      pending.catch(function () { /* Autoplay blockiert: Poster bleibt. */ });
    }
  }

  nodes.forEach(function (video) {
    video.addEventListener("error", function () {
      markFallback(video);
      pause(video);
    });
  });

  var article = [];
  var lazy = [];
  nodes.forEach(function (video) {
    if (video.getAttribute("data-ndasi-hero") === "article") article.push(video);
    else lazy.push(video);
  });

  article.forEach(function (video) {
    video.preload = "metadata";
    play(video);
  });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) playing.slice().forEach(pause);
  });

  if (!lazy.length) return;

  if (!("IntersectionObserver" in window)) {
    if (lazy[0] && lazy[0].getAttribute("data-ndasi-hero") === "featured") play(lazy[0]);
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var video = entry.target;
      if (entry.isIntersecting && entry.intersectionRatio >= 0.5) play(video);
      else pause(video);
    });
  }, { threshold: [0, 0.5] });

  lazy.forEach(function (video) { observer.observe(video); });
})();
