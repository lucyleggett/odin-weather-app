import "./style.css";
import { initWeatherIcons, printWeather } from "./display.js";
import {
  fetchCoords,
  reverseGeocode,
  getUserLocation,
  initAutocomplete,
} from "./gm-api.js";

async function loadLocalWeather() {
  const coords = await fetchCoords();
  const address = await reverseGeocode(coords);
  fetchAndRenderWeather("C", address);
}

loadLocalWeather();
initWeatherIcons();

initAutocomplete((selectedCity) => {
  fetchAndRenderWeather(tempMeasure, selectedCity);
});

function fetchAndRenderWeather(tempMeasure, targetLocation) {
  getWeather(tempMeasure, targetLocation).then((data) => {
    printWeather(data);
  });
}

function fahrenheitToCelsius(fahrenheit) {
  const conversion = ((fahrenheit - 32) * 5) / 9;
  const rounded = Math.round(conversion * 10) / 10;

  return rounded;
}

async function getWeather(tempMeasure, location) {
  try {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=PRX3YGK8BQF8AKALJ3T4JK23T`,
    );
    const weatherData = await response.json();
    const currentConditions = weatherData.currentConditions;

    let forecastData = {
      address: weatherData.resolvedAddress,
      conditions: currentConditions.conditions,
      feelsLike: currentConditions.feelslike,
      chanceOfRain: currentConditions.precipprob,
      sunrise: currentConditions.sunrise,
      sunset: currentConditions.sunset,
      humidity: currentConditions.humidity,
      uvIndex: currentConditions.uvindex,
      windSpeed: currentConditions.windspeed,
    };

    if (tempMeasure === "C") {
      forecastData.temperature = fahrenheitToCelsius(currentConditions.temp);
      forecastData.temperatureMeasure = "celcius";
    } else {
      forecastData.temperature = currentConditions.temp;
      forecastData.temperatureMeasure = "fahrenheit";
    }

    console.log(forecastData);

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

const tempToggle = document.querySelector(".toggle");
tempToggle.addEventListener("click", (event) => {
  const toggleOn = document.querySelector(".toggle-on");
  const toggleOff = document.querySelector(".toggle-off");

  const currLocation = `${document.querySelector("h1.city").textContent}, ${document.querySelector("h2.country").textContent}`;

  toggleOn.classList.toggle("disabled");
  toggleOff.classList.toggle("disabled");

  if (toggleOn.classList.contains("disabled")) {
    fetchAndRenderWeather("C", currLocation);
  } else {
    fetchAndRenderWeather("F", currLocation);
  }
});
