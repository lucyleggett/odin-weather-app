import { setOptions, importLibrary } from "@googlemaps/js-api-loader";
import { add } from "date-fns";

setOptions({
  key: "AIzaSyDndqhPp0DdMiThLYgzFmioiMb4FPqTwjU",
});

export async function fetchCoords() {
  try {
    console.log("Requesting permission...");
    const coords = await getUserLocation();

    return coords;
  } catch (error) {
    console.error(`Failed to get location: ${error.message}`);
  }
}

export async function reverseGeocode(coords) {
  try {
    const { Geocoder } = await importLibrary("geocoding");
    const geocoder = new Geocoder();

    const latLng = { lat: coords.latitude, lng: coords.longitude };
    const response = await geocoder.geocode({ location: latLng });

    if (response.results && response.results[0]) {
      const addressComponents = response.results[0].address_components;
      const address = extractCityAndCountry(addressComponents);
      return address;
    }
    return null;
  } catch (error) {
    console.error("Geocoding error:", error);
  }
}

function extractCityAndCountry(addressComponents) {
  let city = "";
  let country = "";

  for (const component of addressComponents) {
    const types = component.types;

    if (types.includes("locality")) {
      city = component.long_name;
    } else if (types.includes("country")) {
      country = component.long_name;
    }

    if (city && country) break;
  }
  const address = `${city}, ${country}`
  return address;
}

export function getUserLocation(options = {}) {
  return new Promise((resolve, reject) => {
    if (!("geolocation" in navigator)) {
      return reject(new Error("Geolocation is not supported by this browser."));
    }

    const defaultOptions = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
      ...options,
    };

    navigator.geolocation.getCurrentPosition(
      (position) => resolve(position.coords),
      (error) => reject(error),
      defaultOptions,
    );
  });
}

export async function initAutocomplete(onCitySelectCallback) {
  await importLibrary("places");

  const placeAutocompleteElement = document.getElementById("location");
  if (!placeAutocompleteElement) return;

  placeAutocompleteElement.addEventListener(
    "gmp-select",
    async ({ placePrediction }) => {
      const place = placePrediction.toPlace();
      await place.fetchFields({
        fields: ["displayName", "formattedAddress", "location"],
      });

      const locationData = place.toJSON();
      const targetLocation = locationData.formattedAddress;

      if (targetLocation.trim() !== "") {
        onCitySelectCallback(targetLocation);
      }
    },
  );
}
