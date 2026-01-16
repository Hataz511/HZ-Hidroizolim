const swiper = new Swiper('.home__swiper', {
  // Optional parameters

  loop: true,
  slidePerview:'auto',

  
  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});