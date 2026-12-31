// VistaNumbers: общие функции
var LS_KEY = "vistanumbers-draft";

function loadData() {
  var draft = localStorage.getItem(LS_KEY);
  if (draft && location.search.indexOf("draft") >= 0) {
    try { return Promise.resolve(JSON.parse(draft)); } catch (e) {}
  }
  return fetch("data.json?v=" + Date.now()).then(function (r) { return r.json(); });
}

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
  });
}

// Глянцевые пузыри, поднимающиеся снизу
function bubbles() {
  var box = document.getElementById("bubbles"); if (!box) return;
  for (var i = 0; i < 14; i++) {
    var b = document.createElement("div"), s = 20 + Math.random() * 70;
    b.className = "bubble";
    b.style.width = b.style.height = s + "px";
    b.style.left = Math.random() * 100 + "%";
    b.style.animationDuration = (14 + Math.random() * 16) + "s";
    b.style.animationDelay = (-Math.random() * 25) + "s";
    box.appendChild(b);
  }
}

// Снег
function snowflakes() {
  var box = document.getElementById("flakes"); if (!box) return;
  var list = [];
  for (var i = 0; i < 34; i++) {
    var s = document.createElement("span");
    s.innerHTML = ICONS.flake(Math.round(8 + Math.random() * 14));
    s.style.opacity = 0.5 + Math.random() * 0.5;
    box.appendChild(s);
    list.push({el: s, x: Math.random() * innerWidth, y: Math.random() * innerHeight, v: 0.4 + Math.random() * 0.9, a: Math.random() * 6});
  }
  (function tick() {
    for (var i = 0; i < list.length; i++) {
      var f = list[i]; f.y += f.v; f.a += 0.02;
      if (f.y > innerHeight) { f.y = -20; f.x = Math.random() * innerWidth; }
      f.el.style.transform = "translate(" + (f.x + Math.sin(f.a) * 14) + "px," + f.y + "px)";
    }
    requestAnimationFrame(tick);
  })();
}

function plashka(b) {
  return "<span class='plashka' style='background:" + esc(b.color) + "'>" + esc(b.label) + "</span>";
}
