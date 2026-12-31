// VistaNumbers — векторные иконки в стиле Frutiger Aero (глянец, стекло, градиенты)
var ICONS = (function () {
  var n = 0;
  function id(p) { return p + (++n); }
  function gloss(w, h, r) { // верхний блик
    var g = id("gl");
    return '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient></defs>' +
      '<ellipse cx="' + w / 2 + '" cy="' + h * 0.3 + '" rx="' + w * 0.36 + '" ry="' + h * 0.22 + '" fill="url(#' + g + ')"/>';
  }
  return {
    // Телефон в зелёном глянцевом шаре
    phone: function (s) {
      var a = id("pa"), b = id("pb");
      return '<svg viewBox="0 0 100 100" width="' + s + '" height="' + s + '"><defs>' +
        '<radialGradient id="' + a + '" cx=".5" cy="1.05" r=".9"><stop offset="0" stop-color="#9dfcc0"/><stop offset=".45" stop-color="#2cc265"/><stop offset="1" stop-color="#0b6a32"/></radialGradient>' +
        '<linearGradient id="' + b + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d6f5e2"/></linearGradient></defs>' +
        '<circle cx="50" cy="50" r="47" fill="url(#' + a + ')" stroke="#0a5a2a" stroke-width="1.5"/>' +
        '<path d="M30 36c0-4 4-8 8-8h4l5 11-5 5c3 7 8 12 15 15l5-5 11 5v4c0 4-4 8-8 8C46 71 30 55 30 36z" fill="url(#' + b + ')" stroke="#0c6a34" stroke-width="1.5" stroke-linejoin="round"/>' +
        '<ellipse cx="50" cy="28" rx="33" ry="19" fill="#fff" opacity=".55"/>' +
        '<circle cx="50" cy="50" r="46" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1"/></svg>';
    },
    // Снежинка в голубом стеклянном шаре
    snowglobe: function (s) {
      var a = id("sa");
      var arm = "";
      for (var i = 0; i < 6; i++) arm += '<g transform="rotate(' + i * 60 + ' 50 54)"><path d="M50 54V30M50 38l-6-5M50 38l6-5M50 46l-5-4M50 46l5-4" stroke="#fff" stroke-width="3.2" stroke-linecap="round" fill="none"/></g>';
      return '<svg viewBox="0 0 100 100" width="' + s + '" height="' + s + '"><defs>' +
        '<radialGradient id="' + a + '" cx=".5" cy=".95" r=".95"><stop offset="0" stop-color="#bff3ff"/><stop offset=".5" stop-color="#3fa9f0"/><stop offset="1" stop-color="#0a4f9e"/></radialGradient></defs>' +
        '<circle cx="50" cy="52" r="45" fill="url(#' + a + ')" stroke="#083f80" stroke-width="1.5"/>' + arm +
        '<circle cx="50" cy="54" r="4" fill="#fff"/>' +
        '<ellipse cx="50" cy="28" rx="31" ry="17" fill="#fff" opacity=".55"/></svg>';
    },
    // Ёлка с золотой звездой
    tree: function (s) {
      var a = id("ta"), b = id("tb");
      return '<svg viewBox="0 0 100 100" width="' + s + '" height="' + s + '"><defs>' +
        '<linearGradient id="' + a + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7ef0a2"/><stop offset=".5" stop-color="#1fa851"/><stop offset="1" stop-color="#0b5e2c"/></linearGradient>' +
        '<radialGradient id="' + b + '" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff6b0"/><stop offset=".5" stop-color="#ffc62b"/><stop offset="1" stop-color="#c78400"/></radialGradient></defs>' +
        '<rect x="44" y="80" width="12" height="12" rx="2" fill="#8a5a2b"/>' +
        '<path d="M50 14L22 52h12L16 82h68L66 52h12z" fill="url(#' + a + ')" stroke="#0a5227" stroke-width="1.5" stroke-linejoin="round"/>' +
        '<path d="M50 18L30 46h16z" fill="#fff" opacity=".4"/>' +
        '<circle cx="40" cy="62" r="4.5" fill="#ff4d5e"/><circle cx="60" cy="70" r="4.5" fill="#4db8ff"/><circle cx="56" cy="50" r="4" fill="#ffd34d"/><circle cx="36" cy="75" r="4" fill="#ffd34d"/>' +
        '<path d="M50 3l3.5 7.5 8 .8-6 5.4 1.8 8-7.3-4.2-7.3 4.2 1.8-8-6-5.4 8-.8z" fill="url(#' + b + ')" stroke="#a86d00" stroke-width="1"/></svg>';
    },
    // Метка на карте — красная глянцевая капля
    pin: function (s) {
      var a = id("pi");
      return '<svg viewBox="0 0 24 32" width="' + s * 0.75 + '" height="' + s + '" style="vertical-align:-4px"><defs>' +
        '<radialGradient id="' + a + '" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#ffb3a8"/><stop offset=".5" stop-color="#f04a3a"/><stop offset="1" stop-color="#9c1d12"/></radialGradient></defs>' +
        '<path d="M12 31C12 31 2 19 2 11a10 10 0 0 1 20 0c0 8-10 20-10 20z" fill="url(#' + a + ')" stroke="#8a1a10" stroke-width="1"/>' +
        '<circle cx="12" cy="11" r="3.6" fill="#fff"/><ellipse cx="10" cy="6" rx="5" ry="2.6" fill="#fff" opacity=".6"/></svg>';
    },
    // Шестерёнка — синий глянец
    gear: function (s) {
      var a = id("ga"), teeth = "";
      for (var i = 0; i < 8; i++) teeth += '<rect x="44" y="6" width="12" height="16" rx="3" transform="rotate(' + i * 45 + ' 50 50)" fill="url(#' + a + ')" stroke="#0b4f8a" stroke-width="1.2"/>';
      return '<svg viewBox="0 0 100 100" width="' + s + '" height="' + s + '"><defs>' +
        '<radialGradient id="' + a + '" cx=".5" cy=".9" r=".9"><stop offset="0" stop-color="#bfe8ff"/><stop offset=".5" stop-color="#3a9be6"/><stop offset="1" stop-color="#0b4f8a"/></radialGradient></defs>' +
        teeth + '<circle cx="50" cy="50" r="34" fill="url(#' + a + ')" stroke="#0b4f8a" stroke-width="1.5"/>' +
        '<circle cx="50" cy="50" r="13" fill="#eaf6ff" stroke="#0b4f8a" stroke-width="1.5"/>' +
        '<ellipse cx="50" cy="32" rx="24" ry="12" fill="#fff" opacity=".5"/></svg>';
    },
    // Часы — стеклянный циферблат
    clock: function (s) {
      var a = id("ca");
      return '<svg viewBox="0 0 100 100" width="' + s + '" height="' + s + '"><defs>' +
        '<radialGradient id="' + a + '" cx=".5" cy=".9" r=".9"><stop offset="0" stop-color="#e8fbff"/><stop offset="1" stop-color="#9fd4f5"/></radialGradient></defs>' +
        '<circle cx="50" cy="50" r="46" fill="#1b6fbf"/><circle cx="50" cy="50" r="40" fill="url(#' + a + ')"/>' +
        '<path d="M50 50V24M50 50l16 10" stroke="#0b3a66" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="#0b3a66"/>' +
        '<ellipse cx="50" cy="28" rx="30" ry="15" fill="#fff" opacity=".55"/></svg>';
    },
    // Подарок
    gift: function (s) {
      var a = id("gi");
      return '<svg viewBox="0 0 100 100" width="' + s + '" height="' + s + '"><defs>' +
        '<linearGradient id="' + a + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8fa0"/><stop offset="1" stop-color="#c41d38"/></linearGradient></defs>' +
        '<rect x="14" y="42" width="72" height="48" rx="6" fill="url(#' + a + ')" stroke="#8c1226" stroke-width="1.5"/>' +
        '<rect x="10" y="30" width="80" height="16" rx="5" fill="url(#' + a + ')" stroke="#8c1226" stroke-width="1.5"/>' +
        '<rect x="44" y="30" width="12" height="60" fill="#ffd34d"/>' +
        '<path d="M50 30c-6-14-26-16-22-4 2 5 14 4 22 4zM50 30c6-14 26-16 22-4-2 5-14 4-22 4z" fill="#ffd34d" stroke="#b88a00" stroke-width="1.2"/>' +
        '<rect x="16" y="32" width="68" height="6" rx="3" fill="#fff" opacity=".5"/></svg>';
    },
    // Маленькая снежинка для снегопада
    flake: function (s) {
      return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '"><g stroke="#fff" stroke-width="2" stroke-linecap="round">' +
        '<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/><path d="M9.5 4L12 6l2.5-2M9.5 20l2.5-2 2.5 2"/></g></svg>';
    }
  };
})();
