const coords = [51.2172, 4.4211];

const map = L.map("map").setView(coords, 16);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 13,
    attribution: '&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
}).addTo(map);

L.marker(coords)
    .addTo(map)
    .bindPopup("Antwerpen Centraal - 2018 ")
    .openPopup();