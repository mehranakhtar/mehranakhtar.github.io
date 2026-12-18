// Horizontal LinkedIn post carousel on the News page: arrow buttons scroll one card at a time.
document.querySelectorAll('.li-carousel').forEach(function (carousel) {
  var track = carousel.querySelector('.li-track');
  var prev = carousel.querySelector('.li-prev');
  var next = carousel.querySelector('.li-next');
  function step() {
    var card = track.querySelector('.linkedin-post');
    return card ? card.getBoundingClientRect().width + 16 : 300;
  }
  function update() {
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  }
  prev.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
  next.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
});
