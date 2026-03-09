// Simple vanilla JS replacement for Webflow slider
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".w-slider").forEach(function (slider) {
    var mask = slider.querySelector(".w-slider-mask");
    var slides = slider.querySelectorAll(".w-slide");
    var leftArrow = slider.querySelector(".w-slider-arrow-left");
    var rightArrow = slider.querySelector(".w-slider-arrow-right");
    var nav = slider.querySelector(".w-slider-nav");
    var current = 0;
    var total = slides.length;
    if (total === 0) return;

    // Style the mask for horizontal sliding
    mask.style.display = "flex";
    mask.style.overflow = "hidden";
    slides.forEach(function (s) {
      s.style.minWidth = "100%";
      s.style.flexShrink = "0";
    });

    function goTo(index) {
      current = ((index % total) + total) % total;
      mask.style.transform = "translateX(-" + current * 100 + "%)";
      mask.style.transition = "transform 0.5s ease";
      // Update nav dots
      if (nav) {
        nav.querySelectorAll("div").forEach(function (dot, i) {
          dot.style.opacity = i === current ? "1" : "0.4";
        });
      }
    }

    // Create nav dots
    if (nav) {
      nav.innerHTML = "";
      nav.style.display = "flex";
      nav.style.justifyContent = "center";
      nav.style.gap = "8px";
      nav.style.marginTop = "12px";
      for (var i = 0; i < total; i++) {
        var dot = document.createElement("div");
        dot.style.width = "10px";
        dot.style.height = "10px";
        dot.style.borderRadius = "50%";
        dot.style.background = "#7B61FF";
        dot.style.cursor = "pointer";
        dot.style.opacity = i === 0 ? "1" : "0.4";
        dot.setAttribute("data-index", i);
        dot.addEventListener("click", function () {
          goTo(parseInt(this.getAttribute("data-index")));
        });
        nav.appendChild(dot);
      }
    }

    if (leftArrow) {
      leftArrow.style.cursor = "pointer";
      leftArrow.addEventListener("click", function () {
        goTo(current - 1);
      });
    }
    if (rightArrow) {
      rightArrow.style.cursor = "pointer";
      rightArrow.addEventListener("click", function () {
        goTo(current + 1);
      });
    }

    // Autoplay
    var autoplay = slider.getAttribute("data-autoplay") === "true";
    var delay = parseInt(slider.getAttribute("data-delay")) || 4000;
    if (autoplay && delay > 0) {
      setInterval(function () {
        goTo(current + 1);
      }, delay);
    }

    goTo(0);
  });
});
