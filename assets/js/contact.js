(function () {
  var S = window.SITE, l = document.getElementById("contact-list"), e = window.esc;
  var h = "<li><strong>Address</strong>" + S.address.map(e).join("<br>") + '<br><a href="' + e(S.mapsUrl) + '" target="_blank" rel="noopener">Open in Google Maps →</a></li>';
  h += '<li><strong>WhatsApp</strong><a href="https://wa.me/' + e(S.whatsapp) + '" target="_blank" rel="noopener">' + e(S.phones[0]) + "</a></li>";
  if (S.email) h += '<li><strong>Email</strong><a href="mailto:' + e(S.email) + '">' + e(S.email) + "</a></li>";
  if (S.instagram) h += '<li><strong>Instagram</strong><a href="' + e(S.instagram) + '" target="_blank" rel="noopener">Follow Aksun International</a></li>';
  l.innerHTML = h;
  document.getElementById("map").src = "https://www.google.com/maps?q=" + encodeURIComponent(S.mapQuery) + "&output=embed";
})();
