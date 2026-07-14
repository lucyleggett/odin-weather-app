import "./style.css";
import { initWeatherIcons, printWeather } from "./display.js";
import { fetchCoords, reverseGeocode, getUserLocation, initAutocomplete } from "./gm-api.js";

async function loadLocalWeather() {
  const coords = await fetchCoords();
  const address = await reverseGeocode(coords);
  fetchAndRenderWeather(address);
}

loadLocalWeather();
initWeatherIcons();

initAutocomplete((selectedCity) => {
  fetchAndRenderWeather(selectedCity);
});

function fetchAndRenderWeather(targetLocation) {
  getWeather(targetLocation).then((data) => {
    printWeather(data);
  })
}

async function getWeather(location) {
  try {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=PRX3YGK8BQF8AKALJ3T4JK23T`,
    );
    const weatherData = await response.json();
    const currentConditions = weatherData.currentConditions;
    console.log(weatherData);

    let forecastData = {
      address: weatherData.resolvedAddress,
      conditions: currentConditions.conditions,
      temperature: currentConditions.temp,
      feelsLike: currentConditions.feelslike,
      chanceOfRain: currentConditions.precipprob,
      sunrise: currentConditions.sunrise,
      sunset: currentConditions.sunset,
      humidity: currentConditions.humidity,
      uvIndex: currentConditions.uvindex,
      windSpeed: currentConditions.windspeed,
    };
    return forecastData;
  } catch (error) {
    console.error("Captured Error:", error.message);
  }
}

const form = document.querySelector("form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const autocompleteElement = document.getElementById("location");
  const locationValue = autocompleteElement ? autocompleteElement.value : "";

  if (locationValue.trim() !== "") {
    fetchAndRenderWeather(locationValue);
  }
});
