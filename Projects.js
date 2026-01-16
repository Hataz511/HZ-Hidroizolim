


document.addEventListener("DOMContentLoaded", () => {
  const swipers = [];
  for (let i = 1; i <= 6; i++) {
    swipers.push(new Swiper(".projectSwiper" + i, {
      loop: true,
      slidesPerView: 1,
      navigation: {
        nextEl: ".projectSwiper" + i + " .swiper-button-next",
        prevEl: ".projectSwiper" + i + " .swiper-button-prev",
      },
    }));
  }
});
