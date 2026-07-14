import lottie from "lottie-web";
import rainAnimation from "@meteocons/lottie/fill/rain.json";
import sunriseAnimation from "@meteocons/lottie/fill/sunrise.json";
import sunsetAnimation from "@meteocons/lottie/fill/sunset.json";
import windAnimation from "@meteocons/lottie/fill/wind.json";
import uvAnimation from "@meteocons/lottie/fill/clear-day.json";
import humidityAnimation from "@meteocons/lottie/fill/humidity.json";

export function initWeatherIcons() {
  const container1 = document.querySelector(".chance-of-rain");

  lottie.loadAnimation({
    container: document.querySelector(".chance-of-rain > div"),
    renderer: "svg",
    loop: true,
    autoplay: true,
    animationData: rainAnimation,
  });

  lottie.loadAnimation({
    container: document.querySelector(".sunrise > div"),
    renderer: "svg",
    loop: true,
    autoplay: true,
    animationData: sunriseAnimation,
  });

  lottie.loadAnimation({
    container: document.querySelector(".sunset > div"),
    renderer: "svg",
    loop: true,
    autoplay: true,
    animationData: sunsetAnimation,
  });

  lottie.loadAnimation({
    container: document.querySelector(".humidity > div"),
    renderer: "svg",
    loop: true,
    autoplay: true,
    animationData: humidityAnimation,
  });

  lottie.loadAnimation({
    container: document.querySelector(".uv-index > div"),
    renderer: "svg",
    loop: true,
    autoplay: true,
    animationData: uvAnimation,
  });

  lottie.loadAnimation({
    container: document.querySelector(".wind-speed > div"),
    renderer: "svg",
    loop: true,
    autoplay: true,
    animationData: windAnimation,
  });
}

function convertCamel(str) {
  const spaced = str.replace(/([A-Z])/g, " $1").toLowerCase();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1).trim();
}

export function printWeather(forecastData) {
  if (!forecastData) return;

  let location =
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

  const tempH2 = document.querySelector("h2.degrees");
  forecastData.temperatureMeasure === "celcius" ? tempH2.textContent = "°C" : tempH2.textContent = "°F"

  const conditionsH2 = document.querySelector(".conditions");
  conditionsH2.textContent = forecastData.conditions;

  const chanceOfRainP = document.querySelector(".chance-of-rain > .text-flex > p");
  const rainProbability = forecastData.chanceOfRain;
  !rainProbability ? chanceOfRainP.textContent = "0%" : chanceOfRainP.textContent = `${rainProbability}%`;

  const humidityP = document.querySelector(".humidity > .text-flex > p");
  humidityP.textContent = `${forecastData.humidity}%`;

  const windSpeedP = document.querySelector(".wind-speed > .text-flex > p");
  windSpeedP.textContent = `${forecastData.windSpeed} km/h`;

  const sunriseP = document.querySelector(".sunrise > .text-flex > p");
  sunriseP.textContent = forecastData.sunrise.slice(0, 5);

  const sunsetP = document.querySelector(".sunset > .text-flex > p");
  sunsetP.textContent = forecastData.sunset.slice(0, 5);

  const uvIndexP = document.querySelector(".uv-index > .text-flex > p");
  uvIndexP.textContent = forecastData.uvIndex;
}
