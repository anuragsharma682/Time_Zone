const API_KEY = "2d818f9a7fba47f887dc1b3859d56b62";

window.onload = () => {
  if (!navigator.geolocation) {
    showError("Geolocation not supported");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    position => {
      const { latitude, longitude } = position.coords;
      fetchTimezone(latitude, longitude, "current-timezone");
    },
    () => showError("Location permission denied")
  );
};

function fetchTimezone(lat, lon, elementId) {
  fetch(`https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${lon}&apiKey=${API_KEY}`)
    .then(res => res.json())
    .then(data => {
      document.getElementById(elementId).innerText =
        data.features[0].properties.timezone.name;
    })
    .catch(() => showError("Failed to fetch timezone"));
}




function getTimezoneByAddress() {
  const address = document.getElementById("address").value.trim();

  if (!address) {
    showError("Please enter an address");
    return;
  }

  fetch(`https://api.geoapify.com/v1/geocode/search?text=${address}&apiKey=${API_KEY}`)
    .then(res => res.json())
    .then(data => {
      if (!data.features.length) {
        showError("Invalid address");
        return;
      }

      const [lon, lat] = data.features[0].geometry.coordinates;
      fetchTimezone(lat, lon, "address-timezone");
      clearError();
    })
    .catch(() => showError("Error fetching address"));
}

function showError(msg) {
  document.getElementById("error").innerText = msg;
}

function clearError() {
  document.getElementById("error").innerText = "";
}
