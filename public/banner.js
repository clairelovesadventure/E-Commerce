"use strict";

(function() {
  // 广告图片数组
  const bannerImages = [
    {
      url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
      alt: "Summer Sale"
    },
    {
      url: "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?w=1200",
      alt: "New Arrivals"
    },
    {
      url: "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=1200",
      alt: "Special Offers"
    }
  ];

  const SLIDE_WIDTH_PERCENT = 100; // 幻灯片宽度百分比
  const SLIDE_INTERVAL = 5000; // 自动轮播间隔时间

  window.addEventListener("load", initBanner);

  /**
   * Initializes the banner component.
   */
  function initBanner() {
    const track = document.querySelector(".banner-track");
    const navContainer = document.querySelector(".banner-nav");
    createSlidesAndDots(track, navContainer);

    let currentSlide = 0;
    const slideCount = bannerImages.length;

    /**
     * Navigates to a specific slide in the banner.
     * @param {number} index - The index of the slide to display.
     */
    function goToSlide(index) {
      track.style.transform = `translateX(-${index * SLIDE_WIDTH_PERCENT}%)`;
      currentSlide = index;
      updateDots();
    }

    /**
     * Updates the active state of navigation dots.
     */
    function updateDots() {
      const dots = document.querySelectorAll(".banner-dot");
      dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide);
      });
    }

    /**
     * Advances to the next slide in the banner.
     */
    function nextSlide() {
      currentSlide = (currentSlide + 1) % slideCount;
      goToSlide(currentSlide);
    }

    // 自动轮播
    setInterval(nextSlide, SLIDE_INTERVAL);
  }

  /**
   * Creates slides and navigation dots for the banner.
   * @param {HTMLElement} track - The container element for slides.
   * @param {HTMLElement} navContainer - The container element for navigation dots.
   */
  function createSlidesAndDots(track, navContainer) {
    bannerImages.forEach((image, index) => {
      const slide = document.createElement("div");
      slide.className = "banner-slide";
      slide.innerHTML = `<img src="${image.url}" alt="${image.alt}">`;
      track.appendChild(slide);

      const dotElement = document.createElement("div");
      dotElement.className = `banner-dot ${index === 0 ? "active" : ""}`;
      dotElement.addEventListener("click", () => {
        const currentTrack = document.querySelector(".banner-track");
        const currentSlideIndex = currentTrack.style.transform.match(/-([0-9]+)/)[1] / SLIDE_WIDTH_PERCENT;
        const dots = document.querySelectorAll(".banner-dot");
        dots.forEach((dotElem, idx) => {
          dotElem.classList.toggle("active", idx === currentSlideIndex);
        });
        currentTrack.style.transform = 
          `translateX(-${index * SLIDE_WIDTH_PERCENT}%)`;
      });
      navContainer.appendChild(dotElement);
    });
  }
})();
