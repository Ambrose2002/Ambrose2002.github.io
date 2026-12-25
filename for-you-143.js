(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Hand-drawn strokes: measure each path so the draw-in is exact.
  document.querySelectorAll("svg.doodle path").forEach(function (path) {
    var len = path.getTotalLength();
    path.style.strokeDasharray = String(len);
    path.style.strokeDashoffset = reduceMotion ? "0" : String(len);
  });

  // Reveal on scroll; hero draws itself straight away.
  document.querySelector(".hero").classList.add("inview");
  var revealTargets = document.querySelectorAll(".reveal, .sheet, .finale");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach(function (el) { el.classList.add("inview"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("inview");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });
    revealTargets.forEach(function (el) { observer.observe(el); });
  }

  // Envelope: tap to open the letter.
  var envelope = document.getElementById("envelopeBtn");
  var letter = document.getElementById("letter");
  envelope.addEventListener("click", function () {
    var open = envelope.classList.toggle("open");
    envelope.setAttribute("aria-expanded", String(open));
    letter.classList.toggle("show", open);
    if (open) {
      window.setTimeout(function () {
        letter.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
      }, 450);
    }
  });

  // Big heart: burst of sketched hearts.
  var heartPath = "M50 84 C20 62 8 44 8 29 C8 15 18 6 30 6 C39 6 47 11 50 19 C53 11 61 6 70 6 C82 6 92 15 92 29 C92 44 80 62 50 84 Z";
  document.getElementById("bigHeart").addEventListener("click", function () {
    var layer = document.getElementById("burstLayer");
    var count = reduceMotion ? 3 : 14;
    for (var i = 0; i < count; i++) {
      var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 100 92");
      svg.setAttribute("class", "burst-heart");
      var p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", heartPath);
      svg.appendChild(p);
      var angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      var dist = 90 + Math.random() * 130;
      svg.style.setProperty("--dx", Math.cos(angle) * dist + "px");
      svg.style.setProperty("--dy", (Math.sin(angle) * dist - 60) + "px");
      svg.style.setProperty("--rot", (Math.random() * 70 - 35) + "deg");
      layer.appendChild(svg);
      (function (node) { window.setTimeout(function () { node.remove(); }, 1700); })(svg);
    }
  });
})();
