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

  window.addEventListener("load", initBanner);

  function initBanner() {
    const track = document.querySelector(".banner-track");
    const navContainer = document.querySelector(".banner-nav");
    
    // 创建轮播图片
    bannerImages.forEach((image, index) => {
      const slide = document.createElement("div");
      slide.className = "banner-slide";
      slide.innerHTML = `<img src="${image.url}" alt="${image.alt}">`;
      track.appendChild(slide);

      // 创建导航点
      const dot = document.createElement("div");
      dot.className = `banner-dot ${index === 0 ? "active" : ""}`;
      dot.addEventListener("click", () => goToSlide(index));
      navContainer.appendChild(dot);
    });

    let currentSlide = 0;
    const slideCount = bannerImages.length;

    function goToSlide(index) {
      track.style.transform = `translateX(-${index * 100}%)`;
      currentSlide = index;
      updateDots();
    }

    function updateDots() {
      const dots = document.querySelectorAll(".banner-dot");
      dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide);
      });
    }

    function nextSlide() {
      currentSlide = (currentSlide + 1) % slideCount;
      goToSlide(currentSlide);
    }

    // 自动轮播
    setInterval(nextSlide, 5000);
  }
})();
