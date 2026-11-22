---
# Built by Jekyll so the map reads the same data file as the page.
---
(function () {
      var SPOT_DATA = {{ site.data.eats_map | jsonify }};
      var __spotMapInstances = {};
      function initSpotMap(key) {
        if (__spotMapInstances[key]) return __spotMapInstances[key];
        var el = document.getElementById('map-' + key);
        if (!el || typeof L === 'undefined') return null;
        var map = L.map(el, { scrollWheelZoom: false });
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(map);
        var bounds = [];
        SPOT_DATA[key].forEach(function (s) {
          if (typeof s.lat !== 'number') return;
          L.circleMarker([s.lat, s.lng], { radius: 8, color: '#9C463C', weight: 2, fillColor: '#B96A5C', fillOpacity: 0.9 }).bindPopup(s.url ? '<strong><a href="' + s.url + '" target="_blank" rel="noopener">' + s.name + '</a></strong><br>' + s.note : '<strong>' + s.name + '</strong><br>' + s.note).addTo(map);
          bounds.push([s.lat, s.lng]);
        });
        if (bounds.length > 1) map.fitBounds(bounds, { padding: [36, 36] });
        else if (bounds.length === 1) map.setView(bounds[0], 13);
        __spotMapInstances[key] = map;
        return map;
      }

      var map = initSpotMap('eats');
      if (map) setTimeout(function () { map.invalidateSize(); }, 60);
}());
