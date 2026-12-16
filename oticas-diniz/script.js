// Tactile press highlight inspired by MihArtes (.ativo) without blocking mobile deep links
(function () {
  var items = document.querySelectorAll('.js-track-press');
  items.forEach(function (el) {
    el.addEventListener('click', function () {
      el.classList.add('ativo');
      setTimeout(function () {
        el.classList.remove('ativo');
      }, 650);
    });
  });
})();
