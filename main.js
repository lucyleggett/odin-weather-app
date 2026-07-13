/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/style.css"
/*!***********************!*\
  !*** ./src/style.css ***!
  \***********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvc3R5bGUuY3NzIiwibWFwcGluZ3MiOiI7QUFBQSIsInNvdXJjZXMiOlsid2VicGFjazovL29kaW4tdG9kby1saXN0Ly4vc3JjL3N0eWxlLmNzcz9lMzIwIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IHt9OyJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/style.css\n\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.css */ \"./src/style.css\");\n\n\nlet location = \"\";\n\nfunction convertCamel(str) {\n  const spaced = str.replace(/([A-Z])/g, \" $1\").toLowerCase();\n  return spaced.charAt(0).toUpperCase() + spaced.slice(1).trim();\n}\n\nasync function getWeather(location) {\n  try {\n    const response = await fetch(\n      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=PRX3YGK8BQF8AKALJ3T4JK23T`,\n    );\n    const weatherData = await response.json();\n    const currentConditions = weatherData.currentConditions;\n    console.log(weatherData)\n\n    let forecastData = {\n      address: weatherData.resolvedAddress,\n      conditions: currentConditions.conditions,\n      temperature: currentConditions.temp,\n      feelsLike: currentConditions.feelslike,\n      chanceOfRain: currentConditions.precipprob,\n      typeOfRain: currentConditions.preciptype,\n      sunrise: currentConditions.sunrise,\n      sunset: currentConditions.sunset,\n      humidity: currentConditions.humidity,\n    };\n    return forecastData;\n  } catch (error) {\n    console.error(\"Captured Error:\", error.message);\n  }\n}\n\nfunction printWeather(forecastData) {\n  if (!forecastData) return;\n  location =\n    forecastData.address.charAt(0).toUpperCase() +\n    forecastData.address.slice(1).replace(/,\\s*[A-Z]{2},/, \",\");\n  const city = location.split(\",\")[0];\n  const country = location.split(\", \")[1];\n\n  const cityH1 = document.querySelector(\".city\");\n  cityH1.textContent = city;\n\n  const countryH2 = document.querySelector(\".country\");\n  countryH2.textContent = country;\n\n  const tempH1 = document.querySelector(\".temperature\");\n  tempH1.textContent = forecastData.temperature;\n\n  const conditionsH2 = document.querySelector(\".conditions\");\n  conditionsH2.textContent = forecastData.conditions;\n  document.querySelector(\".degrees\").textContent = \"°F\";\n\n  for (const [key, value] of Object.entries(forecastData).slice(1)) {\n    const sentenceCase = convertCamel(key);\n    const message = `${sentenceCase}: ${value}`;\n    console.log(message);\n  }\n}\n\nconst form = document.querySelector(\"form\");\nform.addEventListener(\"submit\", (event) => {\n  event.preventDefault();\n  const locationValue = document.querySelector(\"input\").value;\n  location = locationValue;\n\n  getWeather(locationValue).then((data) => {\n    printWeather(data);\n    form.reset();\n  });\n});\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7QUFBcUI7O0FBRXJCOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLDZGQUE2RixTQUFTO0FBQ3RHO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLElBQUk7QUFDSjtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQSxxREFBcUQsRUFBRTtBQUN2RDtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0EsdUJBQXVCLGFBQWEsSUFBSSxNQUFNO0FBQzlDO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSCxDQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vb2Rpbi10b2RvLWxpc3QvLi9zcmMvaW5kZXguanM/MjVkYyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgXCIuL3N0eWxlLmNzc1wiO1xuXG5sZXQgbG9jYXRpb24gPSBcIlwiO1xuXG5mdW5jdGlvbiBjb252ZXJ0Q2FtZWwoc3RyKSB7XG4gIGNvbnN0IHNwYWNlZCA9IHN0ci5yZXBsYWNlKC8oW0EtWl0pL2csIFwiICQxXCIpLnRvTG93ZXJDYXNlKCk7XG4gIHJldHVybiBzcGFjZWQuY2hhckF0KDApLnRvVXBwZXJDYXNlKCkgKyBzcGFjZWQuc2xpY2UoMSkudHJpbSgpO1xufVxuXG5hc3luYyBmdW5jdGlvbiBnZXRXZWF0aGVyKGxvY2F0aW9uKSB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaChcbiAgICAgIGBodHRwczovL3dlYXRoZXIudmlzdWFsY3Jvc3NpbmcuY29tL1Zpc3VhbENyb3NzaW5nV2ViU2VydmljZXMvcmVzdC9zZXJ2aWNlcy90aW1lbGluZS8ke2xvY2F0aW9ufT9rZXk9UFJYM1lHSzhCUUY4QUtBTEozVDRKSzIzVGAsXG4gICAgKTtcbiAgICBjb25zdCB3ZWF0aGVyRGF0YSA9IGF3YWl0IHJlc3BvbnNlLmpzb24oKTtcbiAgICBjb25zdCBjdXJyZW50Q29uZGl0aW9ucyA9IHdlYXRoZXJEYXRhLmN1cnJlbnRDb25kaXRpb25zO1xuICAgIGNvbnNvbGUubG9nKHdlYXRoZXJEYXRhKVxuXG4gICAgbGV0IGZvcmVjYXN0RGF0YSA9IHtcbiAgICAgIGFkZHJlc3M6IHdlYXRoZXJEYXRhLnJlc29sdmVkQWRkcmVzcyxcbiAgICAgIGNvbmRpdGlvbnM6IGN1cnJlbnRDb25kaXRpb25zLmNvbmRpdGlvbnMsXG4gICAgICB0ZW1wZXJhdHVyZTogY3VycmVudENvbmRpdGlvbnMudGVtcCxcbiAgICAgIGZlZWxzTGlrZTogY3VycmVudENvbmRpdGlvbnMuZmVlbHNsaWtlLFxuICAgICAgY2hhbmNlT2ZSYWluOiBjdXJyZW50Q29uZGl0aW9ucy5wcmVjaXBwcm9iLFxuICAgICAgdHlwZU9mUmFpbjogY3VycmVudENvbmRpdGlvbnMucHJlY2lwdHlwZSxcbiAgICAgIHN1bnJpc2U6IGN1cnJlbnRDb25kaXRpb25zLnN1bnJpc2UsXG4gICAgICBzdW5zZXQ6IGN1cnJlbnRDb25kaXRpb25zLnN1bnNldCxcbiAgICAgIGh1bWlkaXR5OiBjdXJyZW50Q29uZGl0aW9ucy5odW1pZGl0eSxcbiAgICB9O1xuICAgIHJldHVybiBmb3JlY2FzdERhdGE7XG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgY29uc29sZS5lcnJvcihcIkNhcHR1cmVkIEVycm9yOlwiLCBlcnJvci5tZXNzYWdlKTtcbiAgfVxufVxuXG5mdW5jdGlvbiBwcmludFdlYXRoZXIoZm9yZWNhc3REYXRhKSB7XG4gIGlmICghZm9yZWNhc3REYXRhKSByZXR1cm47XG4gIGxvY2F0aW9uID1cbiAgICBmb3JlY2FzdERhdGEuYWRkcmVzcy5jaGFyQXQoMCkudG9VcHBlckNhc2UoKSArXG4gICAgZm9yZWNhc3REYXRhLmFkZHJlc3Muc2xpY2UoMSkucmVwbGFjZSgvLFxccypbQS1aXXsyfSwvLCBcIixcIik7XG4gIGNvbnN0IGNpdHkgPSBsb2NhdGlvbi5zcGxpdChcIixcIilbMF07XG4gIGNvbnN0IGNvdW50cnkgPSBsb2NhdGlvbi5zcGxpdChcIiwgXCIpWzFdO1xuXG4gIGNvbnN0IGNpdHlIMSA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIuY2l0eVwiKTtcbiAgY2l0eUgxLnRleHRDb250ZW50ID0gY2l0eTtcblxuICBjb25zdCBjb3VudHJ5SDIgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLmNvdW50cnlcIik7XG4gIGNvdW50cnlIMi50ZXh0Q29udGVudCA9IGNvdW50cnk7XG5cbiAgY29uc3QgdGVtcEgxID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi50ZW1wZXJhdHVyZVwiKTtcbiAgdGVtcEgxLnRleHRDb250ZW50ID0gZm9yZWNhc3REYXRhLnRlbXBlcmF0dXJlO1xuXG4gIGNvbnN0IGNvbmRpdGlvbnNIMiA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIuY29uZGl0aW9uc1wiKTtcbiAgY29uZGl0aW9uc0gyLnRleHRDb250ZW50ID0gZm9yZWNhc3REYXRhLmNvbmRpdGlvbnM7XG4gIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIuZGVncmVlc1wiKS50ZXh0Q29udGVudCA9IFwiwrBGXCI7XG5cbiAgZm9yIChjb25zdCBba2V5LCB2YWx1ZV0gb2YgT2JqZWN0LmVudHJpZXMoZm9yZWNhc3REYXRhKS5zbGljZSgxKSkge1xuICAgIGNvbnN0IHNlbnRlbmNlQ2FzZSA9IGNvbnZlcnRDYW1lbChrZXkpO1xuICAgIGNvbnN0IG1lc3NhZ2UgPSBgJHtzZW50ZW5jZUNhc2V9OiAke3ZhbHVlfWA7XG4gICAgY29uc29sZS5sb2cobWVzc2FnZSk7XG4gIH1cbn1cblxuY29uc3QgZm9ybSA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCJmb3JtXCIpO1xuZm9ybS5hZGRFdmVudExpc3RlbmVyKFwic3VibWl0XCIsIChldmVudCkgPT4ge1xuICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICBjb25zdCBsb2NhdGlvblZhbHVlID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcImlucHV0XCIpLnZhbHVlO1xuICBsb2NhdGlvbiA9IGxvY2F0aW9uVmFsdWU7XG5cbiAgZ2V0V2VhdGhlcihsb2NhdGlvblZhbHVlKS50aGVuKChkYXRhKSA9PiB7XG4gICAgcHJpbnRXZWF0aGVyKGRhdGEpO1xuICAgIGZvcm0ucmVzZXQoKTtcbiAgfSk7XG59KTtcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval-source-map devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;