/* Progressive enhancement only: the site reads fine without JavaScript.
   - marks the current section in the header nav
   - reveals sections as they enter the viewport (skipped for reduced motion users)
   - gives the demo video a visible fallback message if the file is missing */

(function () {
  "use strict";

  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-nav a"));
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      var visible = entries
        .filter(function (entry) { return entry.isIntersecting; })
        .sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });
      if (!visible.length) return;
      var id = visible[0].target.id;
      navLinks.forEach(function (link) {
        link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
      });
    }, { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.15, 0.4] });
    sections.forEach(function (section) { navObserver.observe(section); });

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion) {
      var revealTargets = document.querySelectorAll(
        ".section > .wrap > h2, .section > .wrap > .section-intro, .shot-grid figure, .timeline li, .compare-card, .log-card, .feedback-grid article, .video-block"
      );
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.1 });
      revealTargets.forEach(function (target) {
        target.classList.add("reveal");
        revealObserver.observe(target);
      });
    }
  }

  var video = document.querySelector(".video-frame video");
  if (video) {
    video.addEventListener("error", function () {
      var frame = video.closest(".video-frame");
      if (frame) frame.classList.add("video-missing");
    });
  }
})();
