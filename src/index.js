import "./style.css";
import { initAutocomplete } from "./autocomplete.js";
import { initWeatherIcons, printWeather } from "./display.js";

initWeatherIcons();

initAutocomplete((selectedCity) => {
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

const form = document.querySelector("form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const autocompleteElement = document.getElementById("location");
  const locationValue = autocompleteElement ? autocompleteElement.value : "";

  if (locationValue.trim() !== "") {
    fetchAndRenderWeather(locationValue);
  }
});
