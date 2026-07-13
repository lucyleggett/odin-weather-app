import lottie from "lottie-web";
import rainAnimation from "@meteocons/lottie/fill/rain.json";
import sunriseAnimation from "@meteocons/lottie/fill/sunrise.json";
import sunsetAnimation from "@meteocons/lottie/fill/sunset.json";
import windAnimation from "@meteocons/lottie/fill/wind.json";
import humidityAnimation from "@meteocons/lottie/fill/humidity.json";
import raindropsAnimation from "@meteocons/lottie/fill/raindrops.json";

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
    container: document.querySelector(".type-of-rain > div"),
    renderer: "svg",
    loop: true,
    autoplay: true,
    animationData: raindropsAnimation,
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

  const conditionsH2 = document.querySelector(".conditions");
  conditionsH2.textContent = forecastData.conditions;
  document.querySelector(".degrees").textContent = "°F";

  const chanceOfRainP = document.querySelector(".chance-of-rain > p");
  chanceOfRainP.textContent = forecastData.typeOfRain;

  const typeOfRainP = document.querySelector(".type-of-rain > p");
  typeOfRainP.textContent = forecastData.typeOfRain;

  const humidityP = document.querySelector(".humidity > p");
  humidityP.textContent = forecastData.humidity;

  const sunriseP = document.querySelector(".sunrise > p");
  sunriseP.textContent = forecastData.sunrise;

  const sunsetP = document.querySelector(".sunset > p");
  sunsetP.textContent = forecastData.sunset;

  for (const [key, value] of Object.entries(forecastData).slice(1)) {
    const sentenceCase = convertCamel(key);
    const message = `${sentenceCase}: ${value}`;
    console.log(message);
  }
}
