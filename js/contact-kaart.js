const coords = [51.2301, 4.4161];

const map = L.map("map").setView(coords, 16);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
}).addTo(map);

L.marker(coords)
    .addTo(map)
    .bindPopup("AP Hogeschool — Campus Spoor Noord (Ellermanstraat)")
    .openPopup();
    
const bounds = [
    [51.2308, 4.4145],
    [51.2292, 4.4178]
];

L.rectangle(bounds, {
    color: "#00ff5e",
    weight: 2,
    fillOpacity: 0.15
}).addTo(map);