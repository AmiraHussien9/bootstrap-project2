


// swiper
const swiper = new Swiper(".mySwiper", {
  slidesPerView: 3,
  spaceBetween: 20,

  breakpoints: {
    0: {
      slidesPerView: 1,
    },

    576: {
      slidesPerView: 2,
    },

    992: {
      slidesPerView: 3,
    },

    1200: {
      slidesPerView: 3,
    }
  },

  navigation: {
    prevEl: ".custom-prev",
    nextEl: ".custom-next",
  },
});
// for responsive
//  const swiper = new Swiper(".mySwiper", {
//   spaceBetween: 20,

//   breakpoints: {
//     0: {
//       slidesPerView: 1,
//     },
//     768: {
//       slidesPerView: 2,
//     },
//     992: {
//       slidesPerView: 3,
//     },
//   },
// });