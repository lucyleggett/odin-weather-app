import { setOptions, importLibrary } from "@googlemaps/js-api-loader";

export async function initAutocomplete(onCitySelectCallback) {
  setOptions({
    key: "AIzaSyCCU4RYvHHK4o_J9TQIaLwKDopNc6iEuKQ",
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
      console.log(locationData);
    },
  );
}

//   importLibrary("places")
//     .then(({ Autocomplete }) => {
//       const autocompleteElement = document.getElementById("location");

//       if (!autocompleteElement) return;

//       autocompleteElement.requestedFields = "address_components,geometry,name";

//       autocompleteElement.addEventListener("gmp-placeselect", (event) => {
//         const place = event.detail.place;

//         if (place && place.name && typeof onCitySelectCallback === "function") {
//           onCitySelectCallback(place.name);
//         }
//       });
//     })
//     .catch((error) => {
//       console.error("Google Maps API package loader crashed:", error);
//     });
// }
