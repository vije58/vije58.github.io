(function () {
  "use strict";
  var root = document.documentElement;
  if (!root.classList.contains("mo")) return;
  var main = document.querySelector("main");
  if (!main) return;

  function done(el, wait) {
    setTimeout(function () { el.classList.remove("mo-in"); }, wait);
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      io.unobserve(el);
      el.classList.add("mo-in");
      el.classList.remove("mo-hide");
      done(el, el.classList.contains("ab-timeline") ? 2800 : 1000);
    });
  }, { rootMargin: "0px 0px -12% 0px", threshold: 0.05 });

  var kids = Array.prototype.slice.call(main.children, 1);
  kids.forEach(function (el) {
    if (!/^(SECTION|DIV|ARTICLE)$/.test(el.tagName)) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return; /* already on screen: leave it */
    el.classList.add("mo-hide");
    io.observe(el);
  });

  document.querySelectorAll(".ab-timeline").forEach(function (t) {
    t.querySelectorAll("li").forEach(function (li, i) { li.style.setProperty("--i", i); });
    t.classList.add("mo-hide");
    io.observe(t);
  });
})();
