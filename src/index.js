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
  console.log(`Today's weather in ${location} ↓`);
  for (const [key, value] of Object.entries(forecastData)) {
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
