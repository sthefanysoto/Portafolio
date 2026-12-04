// Marks the current section in the navigation bar while scrolling
(function () {
  var links = document.querySelectorAll('nav a[href^="#"]');
  var map = {};
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });

  if (!('IntersectionObserver' in window)) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (a) { a.classList.remove('active'); });
      var link = map[entry.target.id];
      if (link) link.classList.add('active');
    });
  }, { rootMargin: '-35% 0px -55% 0px' });

  Object.keys(map).forEach(function (id) {
    var section = document.getElementById(id);
    if (section) observer.observe(section);
  });
})();
