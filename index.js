$('.owl-carousel').owlCarousel({
  loop: true,
  margin: 10,
  autoplay: true,
  autoplayTimeout: 3000,
  autoplayHoverPause: true,
  responsive: {
    0: {
      items: 2   // 👈 Mobile
    },
    576: {
      items: 2   // 👈 Tablet
    },
    992: {
      items: 4   // 👈 Desktop
    }
  }
});
