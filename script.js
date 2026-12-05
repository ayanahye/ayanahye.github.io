(function () {
  var root = document.documentElement,
    t = document.getElementById("theme-toggle");
  function set(d) {
    root.setAttribute("data-theme", d ? "dark" : "light");
    t.textContent = d ? "Light mode" : "Dark mode";
  }
  var saved = null;
  try {
    saved = localStorage.getItem("theme");
  } catch (e) {}
  set(
    saved
      ? saved === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches,
  );
  t.onclick = function () {
    var d = root.getAttribute("data-theme") !== "dark";
    set(d);
    try {
      localStorage.setItem("theme", d ? "dark" : "light");
    } catch (e) {}
  };
  var entries = document.querySelectorAll("#entry-list article"),
    btns = document.querySelectorAll(".filters button");
  function filter(tag) {
    var n = 0;
    entries.forEach(function (e) {
      var s = tag === "all" || e.dataset.tags.split(" ").indexOf(tag) > -1;
      e.classList.toggle("hidden", !s);
      if (s) n++;
    });
    btns.forEach(function (b) {
      b.classList.toggle("active", b.dataset.filter === tag);
    });
    var c = document.getElementById("entry-count");
    if (c) c.textContent = n;
  }
  btns.forEach(function (b) {
    b.onclick = function () {
      filter(b.dataset.filter);
    };
  });
  if (entries.length) filter("all");
})();
