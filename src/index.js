import "./style.css";

let location = "";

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
  location = forecastData.address.charAt(0).toUpperCase() + forecastData.address.slice(1);
  console.log(`Today's weather in ${location} ↓`);

  for (const [key, value] of Object.entries(forecastData).slice(1)) {
    const sentenceCase = convertCamel(key);
    const message = `${sentenceCase}: ${value}`;
    console.log(message);
  }
}

const form = document.querySelector("form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const locationValue = document.querySelector("input").value;
  location = locationValue;

  getWeather(locationValue).then((data) => {
    printWeather(data);
  });
});
