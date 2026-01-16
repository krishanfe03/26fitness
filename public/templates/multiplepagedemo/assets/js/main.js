// public/templates/multiplepagedemo/assets/js/main.js

console.log("multiplepagedemo JS loaded");

// Simple odometer-like animation (for demo only)
(function () {
  function animateOdometer(el) {
    var targetStr = el.getAttribute("data-counter-value") || "0";
    var target = parseInt(targetStr, 10) || 0;
    var duration = 1600;
    var startVal = 0;
    var start = performance.now();

    function frame(now) {
      var progress = Math.min((now - start) / duration, 1);
      var value = Math.floor(startVal + (target - startVal) * progress);
      el.textContent = value.toString();
      if (progress < 1) {
        requestAnimationFrame(frame);
      }
    }

    requestAnimationFrame(frame);
  }

  function initOdometers() {
    var els = document.querySelectorAll(".odometer[data-counter-value]");
    if (!els.length) return;

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateOdometer(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );

      els.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      // Fallback: animate immediately
      els.forEach(animateOdometer);
    }
  }

  window.addEventListener("DOMContentLoaded", initOdometers);
})();
