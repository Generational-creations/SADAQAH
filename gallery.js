(function () {
  var fieldImages = [
    "SD.jpg",
    "IMG-20261114-WA0128.jpg",
    "IMG-20261114-WA0129.jpg",
    "IMG-20261114-WA0130.jpg",
    "IMG-20261114-WA0131.jpg",
    "IMG-20261114-WA0132.jpg",
    "IMG-20261114-WA0133.jpg",
    "IMG-20261114-WA0134.jpg",
    "IMG-20261114-WA0135.jpg",
    "IMG-20261114-WA0137.jpg",
    "IMG-20261114-WA0138.jpg",
    "IMG-20261114-WA0139.jpg",
    "IMG-20261114-WA0140.jpg",
    "IMG-20261114-WA0141.jpg",
    "IMG-20261114-WA0142.jpg",
    "IMG-20261114-WA0143.jpg",
    "IMG-20261114-WA0144.jpg",
    "IMG-20261114-WA0145.jpg",
    "IMG-20261114-WA0146.jpg",
    "IMG-20261114-WA0147.jpg",
    "IMG-20261114-WA0148.jpg",
    "IMG-20261114-WA0151.jpg",
    "IMG-20261114-WA0152.jpg",
    "IMG-20261114-WA0153.jpg",
    "IMG-20261114-WA0179.jpg",
    "IMG-20261114-WA0181.jpg",
  ];
  var grid = document.getElementById("field-gallery");
  var menuButton = document.querySelector(".menu-toggle");
  var primaryNav = document.getElementById("primary-nav");
  var siteHeader = document.querySelector("header");
  function updateHeader() {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 20);
  }
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  var backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    function updateBackToTop() {
      backToTop.hidden = window.scrollY < 300;
    }
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();
  }

  fieldImages.forEach(function (name, index) {
    var image = document.createElement("div");
    image.className = "ph gallery-slide";
    image.setAttribute("role", "img");
    image.setAttribute(
      "aria-label",
      name === "SD.jpg" ? "SADAQAH logo" : "Field photo " + index
    );
    image.style.backgroundImage = 'url("images/' + name + '")';
    grid.appendChild(image);
  });

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var userPaused = reducedMotion.matches;
  var manualPauseUntil = 0;
  var carouselStates = [];

  function updateAutoplayToggles() {
    carouselStates.forEach(function (state) {
      state.updateAutoplayToggle();
    });
  }

  function noteManualInteraction() {
    manualPauseUntil = Date.now() + 5000;
  }

  function setupCarousel(carousel) {
    var track = carousel.querySelector(".gallery-carousel-track");
    var previousButton = carousel.querySelector("[data-gallery-prev]");
    var nextButton = carousel.querySelector("[data-gallery-next]");
    var autoplayToggle = carousel.querySelector("[data-gallery-toggle]");
    var hoverPaused = false;
    var focusPaused = false;
    var slides = track.querySelectorAll(".gallery-slide, .campaign-poster");

    if ("IntersectionObserver" in window) {
      track.setAttribute("data-transition-ready", "true");
      var slideObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            entry.target.classList.toggle(
              "is-current",
              entry.isIntersecting && entry.intersectionRatio >= 0.65
            );
          });
        },
        { root: track, threshold: 0.65 }
      );
      slides.forEach(function (slide) {
        slideObserver.observe(slide);
      });
    }

    function updateAutoplayToggle() {
      autoplayToggle.textContent = userPaused ? "Resume auto-scroll" : "Pause auto-scroll";
      autoplayToggle.setAttribute("aria-pressed", String(userPaused));
      autoplayToggle.setAttribute(
        "aria-label",
        userPaused ? "Resume automatic photo scrolling" : "Pause automatic photo scrolling"
      );
    }

    function moveGallery(direction) {
      var firstSlide = track.querySelector(".gallery-slide, .campaign-poster");
      var maxScroll = track.scrollWidth - track.clientWidth;
      if (!firstSlide || maxScroll <= 0) return;

      var styles = window.getComputedStyle(track);
      var gap = parseFloat(styles.columnGap) || parseFloat(styles.gap) || 0;
      var distance = firstSlide.getBoundingClientRect().width + gap;
      var behavior = reducedMotion.matches ? "auto" : "smooth";

      if (direction > 0 && track.scrollLeft >= maxScroll - 8) {
        track.scrollTo({ left: 0, behavior: behavior });
      } else if (direction < 0 && track.scrollLeft <= 8) {
        track.scrollTo({ left: maxScroll, behavior: behavior });
      } else {
        track.scrollBy({ left: direction * distance, behavior: behavior });
      }
    }

    previousButton.addEventListener("click", function () {
      noteManualInteraction();
      moveGallery(-1);
    });
    nextButton.addEventListener("click", function () {
      noteManualInteraction();
      moveGallery(1);
    });
    autoplayToggle.addEventListener("click", function () {
      userPaused = !userPaused;
      updateAutoplayToggles();
    });
    carousel.addEventListener("pointerenter", function (event) {
      if (event.pointerType === "mouse") hoverPaused = true;
    });
    carousel.addEventListener("pointerleave", function (event) {
      if (event.pointerType === "mouse") hoverPaused = false;
    });
    carousel.addEventListener("pointerdown", function () {
      focusPaused = false;
    });
    carousel.addEventListener("focusin", function (event) {
      focusPaused = event.target.matches(":focus-visible");
    });
    carousel.addEventListener("focusout", function () {
      window.setTimeout(function () {
        focusPaused =
          carousel.contains(document.activeElement) &&
          document.activeElement.matches(":focus-visible");
      }, 0);
    });
    track.addEventListener("wheel", noteManualInteraction, { passive: true });
    track.addEventListener("touchstart", noteManualInteraction, { passive: true });
    track.addEventListener("pointerdown", noteManualInteraction);
    carouselStates.push({
      moveGallery: moveGallery,
      updateAutoplayToggle: updateAutoplayToggle,
      isInteractionPaused: function () {
        return hoverPaused || focusPaused;
      },
    });
    updateAutoplayToggle();
  }

  document.querySelectorAll("[data-gallery-carousel]").forEach(setupCarousel);
  var autoplayCarouselIndex = 0;
  reducedMotion.addEventListener("change", function (event) {
    userPaused = event.matches;
    updateAutoplayToggles();
  });
  window.setInterval(function () {
    var temporarilyPaused = carouselStates.some(function (state) {
      return state.isInteractionPaused();
    });
    if (
      !userPaused &&
      !temporarilyPaused &&
      Date.now() >= manualPauseUntil &&
      carouselStates.length
    ) {
      carouselStates[autoplayCarouselIndex].moveGallery(1);
      autoplayCarouselIndex = (autoplayCarouselIndex + 1) % carouselStates.length;
    }
  }, 1000);

  function setMenuOpen(open) {
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    primaryNav.classList.toggle("is-open", open);
  }

  menuButton.addEventListener("click", function () {
    setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
  });
  primaryNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenuOpen(false);
    });
  });
  document.addEventListener("click", function (event) {
    if (
      menuButton.getAttribute("aria-expanded") === "true" &&
      !primaryNav.contains(event.target) &&
      !menuButton.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setMenuOpen(false);
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 760) setMenuOpen(false);
  });
})();
