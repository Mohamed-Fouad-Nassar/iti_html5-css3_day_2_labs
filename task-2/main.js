const map = L.map("map").setView([20, 0], 2); // world view

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);

let marker;

async function getCountryPos(country) {
  const response = await fetch(
    `https://restcountries.com/v3.1/name/${country}`
  );
  const data = await response.json();
  return data[0].latlng;
}

document.getElementById("countries").addEventListener("change", async (e) => {
  getCountryPos(e.target.value)
    .then((pos) => {
      if (marker) map.removeLayer(marker);
      marker = L.marker(pos).addTo(map);
    })
    .catch((err) => console.log(err));
});
