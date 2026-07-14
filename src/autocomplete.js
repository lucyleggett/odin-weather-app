import { setOptions, importLibrary } from "@googlemaps/js-api-loader";

export async function initAutocomplete(onCitySelectCallback) {
  setOptions({
    key: "AIzaSyDndqhPp0DdMiThLYgzFmioiMb4FPqTwjU",
  });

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
