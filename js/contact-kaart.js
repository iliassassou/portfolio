const coords = [51.2172, 4.4211];

const map = L.map("map").setView(coords, 16);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 16,
  attribution: '&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>-bijdragers'
}).addTo(map);

const logo = L.icon({
  iconUrl: "assets/images/icon.svg",
  iconSize: [ 48, 48 ],
  iconAnchor: [ 24, 24 ],
  popupAnchor: [ 0, -26 ]
});

L.marker(coords, {
  icon: logo,
  alt: "Locatie Antwerpen Centraal",
  title: "Antwerpen Centraal"
})
  .addTo(map)

