import "./style.css";
import { init } from "./autocomplete.js";

let location = "";

init((selectedCity) => {
  console.log(`Autocomplete selected: ${selectedCity}`);
  getWeather(selectedCity).then((data) => {
    printWeather(data);
  });
});

function fetchAndRenderWeather(targetLocation) {
  getWeather(targetLocation).then((data) => {
    printWeather(data);
  })
}

function convertCamel(str) {
  const spaced = str.replace(/([A-Z])/g, " $1").toLowerCase();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1).trim();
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
      typeOfRain: currentConditions.preciptype,
      sunrise: currentConditions.sunrise,
      sunset: currentConditions.sunset,
      humidity: currentConditions.humidity,
    };
    return forecastData;
  } catch (error) {
    console.error("Captured Error:", error.message);
  }
}

function printWeather(forecastData) {
  if (!forecastData) return;
  location =
    forecastData.address.charAt(0).toUpperCase() +
    forecastData.address.slice(1).replace(/,\s*[A-Z]{2},/, ",");
  const city = location.split(",")[0];
  const country = location.split(", ")[1];

  const cityH1 = document.querySelector(".city");
  cityH1.textContent = city;

  const countryH2 = document.querySelector(".country");
  countryH2.textContent = country;

  const tempH1 = document.querySelector(".temperature");
  tempH1.textContent = forecastData.temperature;

  const conditionsH2 = document.querySelector(".conditions");
  conditionsH2.textContent = forecastData.conditions;
  document.querySelector(".degrees").textContent = "°F";

  for (const [key, value] of Object.entries(forecastData).slice(1)) {
    const sentenceCase = convertCamel(key);
    const message = `${sentenceCase}: ${value}`;
    console.log(message);
  }
}

const form = document.querySelector("form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const autocompleteElement = document.getElementById("location");
  const locationValue = autocompleteElement ? autocompleteElement.value : "";

  if (locationValue.trim() !== "") {
    location = locationValue;
    fetchAndRenderWeather(locationValue);
  }
});
