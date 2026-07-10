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

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.css */ \"./src/style.css\");\nObject(function webpackMissingModule() { const e = new Error(\"Cannot find module './storage.js'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }());\nObject(function webpackMissingModule() { const e = new Error(\"Cannot find module './display.js'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }());\nObject(function webpackMissingModule() { const e = new Error(\"Cannot find module './task.js'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }());\nObject(function webpackMissingModule() { const e = new Error(\"Cannot find module './project.js'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }());\nObject(function webpackMissingModule() { const e = new Error(\"Cannot find module './filter.js'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }());\nObject(function webpackMissingModule() { const e = new Error(\"Cannot find module './date.js'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }());\nObject(function webpackMissingModule() { const e = new Error(\"Cannot find module './event.js'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }());\nObject(function webpackMissingModule() { const e = new Error(\"Cannot find module './animate.js'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }());\n\n\n\n\n\n\n\n\n\n\nfunction Controller() {\n  const display = Object(function webpackMissingModule() { const e = new Error(\"Cannot find module './display.js'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }())();\n\n  const loadApplicationState = () => {\n    const hasData = Object(function webpackMissingModule() { const e = new Error(\"Cannot find module './storage.js'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }()).retrieveStorage();\n    if (!hasData) loadDummyData();\n  };\n\n  const loadDummyData = () => {\n    const defaultProject = new Object(function webpackMissingModule() { const e = new Error(\"Cannot find module './project.js'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }())({\n      name: \"Example Project\",\n      color: \"#7E5CBC\",\n    });\n\n    const dummyTask = new Object(function webpackMissingModule() { const e = new Error(\"Cannot find module './task.js'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }())({\n      title: \"Create your first task!\",\n      description: \"Swipe right to create your first project 😊\",\n      checklist: [],\n      dueDate: new Date().toISOString().split(\"T\")[0],\n    });\n\n    const checklistItems = [\n      \"Return here and hit the ➕ button to add a new task\",\n      \"Assign the task to your new project in the bottom corner 🗄️\",\n      \"Click the green dot to set its priority 🚦\",\n      \"Add a deadline 🗓️\",\n      \"Filter tasks by project, priority or status at the top of the screen 🧐\",\n    ];\n\n    for (const item of checklistItems) {\n      dummyTask.addChecklistItem(item);\n    }\n\n    defaultProject.addTask(dummyTask);\n    Object(function webpackMissingModule() { const e = new Error(\"Cannot find module './storage.js'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }()).saveIfStorageAvailable();\n  };\n\n  const initializeProjects = () => {\n    Object(function webpackMissingModule() { const e = new Error(\"Cannot find module './project.js'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }()).getAllProjects().forEach((proj) => {\n      display.renderProjectCard(proj);\n    });\n  };\n\n  const initializeTasks = () => {\n    Object(function webpackMissingModule() { const e = new Error(\"Cannot find module './project.js'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }()).getAllProjects().forEach((proj) => {\n      proj.tasks.forEach((task) => {\n        display.renderTaskCard(task, proj);\n      });\n    });\n  };\n\n  loadApplicationState();\n\n  Object(function webpackMissingModule() { const e = new Error(\"Cannot find module './event.js'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }())(display);\n  initializeTasks();\n  initializeProjects();\n\n  Object(function webpackMissingModule() { const e = new Error(\"Cannot find module './date.js'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }())();\n  Object(function webpackMissingModule() { const e = new Error(\"Cannot find module './event.js'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }())();\n\n  document.addEventListener(\"DOMContentLoaded\", () => {\n    const filterMenu = document.querySelector(\".filter-menu\");\n\n    if (filterMenu) {\n      requestAnimationFrame(() => {\n        requestAnimationFrame(() => {\n          filterMenu.classList.remove(\"no-transition\");\n        });\n      });\n    }\n  });\n\n  const animate = Object(function webpackMissingModule() { const e = new Error(\"Cannot find module './animate.js'\"); e.code = 'MODULE_NOT_FOUND'; throw e; }())();\n}\n\nconst controller = Controller();\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7OztBQUFxQjtBQUM0QjtBQUNWO0FBQ047QUFDTTtBQUNGO0FBQ1c7QUFPNUI7QUFDbUI7O0FBRXZDO0FBQ0Esa0JBQWtCLDZJQUFPOztBQUV6QjtBQUNBLG9CQUFvQiw2SUFBaUI7QUFDckM7QUFDQTs7QUFFQTtBQUNBLCtCQUErQiw2SUFBTztBQUN0QztBQUNBO0FBQ0EsS0FBSzs7QUFFTCwwQkFBMEIsMElBQUk7QUFDOUI7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLOztBQUVMO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBLElBQUksNklBQWlCO0FBQ3JCOztBQUVBO0FBQ0EsSUFBSSw2SUFBTztBQUNYO0FBQ0EsS0FBSztBQUNMOztBQUVBO0FBQ0EsSUFBSSw2SUFBTztBQUNYO0FBQ0E7QUFDQSxPQUFPO0FBQ1AsS0FBSztBQUNMOztBQUVBOztBQUVBLEVBQUUsMklBQWlCO0FBQ25CO0FBQ0E7O0FBRUEsRUFBRSwwSUFBbUI7QUFDckIsRUFBRSwySUFBcUI7O0FBRXZCO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1QsT0FBTztBQUNQO0FBQ0EsR0FBRzs7QUFFSCxrQkFBa0IsNklBQU87QUFDekI7O0FBRUEiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9vZGluLXRvZG8tbGlzdC8uL3NyYy9pbmRleC5qcz8yNWRjIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBcIi4vc3R5bGUuY3NzXCI7XG5pbXBvcnQgeyBTdG9yYWdlQ29udHJvbGxlciB9IGZyb20gXCIuL3N0b3JhZ2UuanNcIjtcbmltcG9ydCB7IERpc3BsYXkgfSBmcm9tIFwiLi9kaXNwbGF5LmpzXCI7XG5pbXBvcnQgeyBUYXNrIH0gZnJvbSBcIi4vdGFzay5qc1wiO1xuaW1wb3J0IHsgUHJvamVjdCB9IGZyb20gXCIuL3Byb2plY3QuanNcIjtcbmltcG9ydCB7IGZpbHRlciB9IGZyb20gXCIuL2ZpbHRlci5qc1wiO1xuaW1wb3J0IHsgYWRkQ2FsZW5kYXJMaXN0ZW5lciB9IGZyb20gXCIuL2RhdGUuanNcIjtcbmltcG9ydCB7XG4gIGFkZE5ld0J0bkxpc3RlbmVyLFxuICBhZGRPcGVuQ2xvc2VUYXNrQ2FyZExpc3RlbmVyLFxuICBhZGRUZXh0QXJlYUdyb3dMaXN0ZW5lcixcbiAgYWRkVGl0bGVTd2lwZUxpc3RlbmVyLFxuICBvbkRPTUxvYWRMaXN0ZW5lcixcbn0gZnJvbSBcIi4vZXZlbnQuanNcIjtcbmltcG9ydCB7IEFuaW1hdGUgfSBmcm9tIFwiLi9hbmltYXRlLmpzXCI7XG5cbmZ1bmN0aW9uIENvbnRyb2xsZXIoKSB7XG4gIGNvbnN0IGRpc3BsYXkgPSBEaXNwbGF5KCk7XG5cbiAgY29uc3QgbG9hZEFwcGxpY2F0aW9uU3RhdGUgPSAoKSA9PiB7XG4gICAgY29uc3QgaGFzRGF0YSA9IFN0b3JhZ2VDb250cm9sbGVyLnJldHJpZXZlU3RvcmFnZSgpO1xuICAgIGlmICghaGFzRGF0YSkgbG9hZER1bW15RGF0YSgpO1xuICB9O1xuXG4gIGNvbnN0IGxvYWREdW1teURhdGEgPSAoKSA9PiB7XG4gICAgY29uc3QgZGVmYXVsdFByb2plY3QgPSBuZXcgUHJvamVjdCh7XG4gICAgICBuYW1lOiBcIkV4YW1wbGUgUHJvamVjdFwiLFxuICAgICAgY29sb3I6IFwiIzdFNUNCQ1wiLFxuICAgIH0pO1xuXG4gICAgY29uc3QgZHVtbXlUYXNrID0gbmV3IFRhc2soe1xuICAgICAgdGl0bGU6IFwiQ3JlYXRlIHlvdXIgZmlyc3QgdGFzayFcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlN3aXBlIHJpZ2h0IHRvIGNyZWF0ZSB5b3VyIGZpcnN0IHByb2plY3Qg8J+YilwiLFxuICAgICAgY2hlY2tsaXN0OiBbXSxcbiAgICAgIGR1ZURhdGU6IG5ldyBEYXRlKCkudG9JU09TdHJpbmcoKS5zcGxpdChcIlRcIilbMF0sXG4gICAgfSk7XG5cbiAgICBjb25zdCBjaGVja2xpc3RJdGVtcyA9IFtcbiAgICAgIFwiUmV0dXJuIGhlcmUgYW5kIGhpdCB0aGUg4p6VIGJ1dHRvbiB0byBhZGQgYSBuZXcgdGFza1wiLFxuICAgICAgXCJBc3NpZ24gdGhlIHRhc2sgdG8geW91ciBuZXcgcHJvamVjdCBpbiB0aGUgYm90dG9tIGNvcm5lciDwn5eE77iPXCIsXG4gICAgICBcIkNsaWNrIHRoZSBncmVlbiBkb3QgdG8gc2V0IGl0cyBwcmlvcml0eSDwn5qmXCIsXG4gICAgICBcIkFkZCBhIGRlYWRsaW5lIPCfl5PvuI9cIixcbiAgICAgIFwiRmlsdGVyIHRhc2tzIGJ5IHByb2plY3QsIHByaW9yaXR5IG9yIHN0YXR1cyBhdCB0aGUgdG9wIG9mIHRoZSBzY3JlZW4g8J+nkFwiLFxuICAgIF07XG5cbiAgICBmb3IgKGNvbnN0IGl0ZW0gb2YgY2hlY2tsaXN0SXRlbXMpIHtcbiAgICAgIGR1bW15VGFzay5hZGRDaGVja2xpc3RJdGVtKGl0ZW0pO1xuICAgIH1cblxuICAgIGRlZmF1bHRQcm9qZWN0LmFkZFRhc2soZHVtbXlUYXNrKTtcbiAgICBTdG9yYWdlQ29udHJvbGxlci5zYXZlSWZTdG9yYWdlQXZhaWxhYmxlKCk7XG4gIH07XG5cbiAgY29uc3QgaW5pdGlhbGl6ZVByb2plY3RzID0gKCkgPT4ge1xuICAgIFByb2plY3QuZ2V0QWxsUHJvamVjdHMoKS5mb3JFYWNoKChwcm9qKSA9PiB7XG4gICAgICBkaXNwbGF5LnJlbmRlclByb2plY3RDYXJkKHByb2opO1xuICAgIH0pO1xuICB9O1xuXG4gIGNvbnN0IGluaXRpYWxpemVUYXNrcyA9ICgpID0+IHtcbiAgICBQcm9qZWN0LmdldEFsbFByb2plY3RzKCkuZm9yRWFjaCgocHJvaikgPT4ge1xuICAgICAgcHJvai50YXNrcy5mb3JFYWNoKCh0YXNrKSA9PiB7XG4gICAgICAgIGRpc3BsYXkucmVuZGVyVGFza0NhcmQodGFzaywgcHJvaik7XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfTtcblxuICBsb2FkQXBwbGljYXRpb25TdGF0ZSgpO1xuXG4gIGFkZE5ld0J0bkxpc3RlbmVyKGRpc3BsYXkpO1xuICBpbml0aWFsaXplVGFza3MoKTtcbiAgaW5pdGlhbGl6ZVByb2plY3RzKCk7XG5cbiAgYWRkQ2FsZW5kYXJMaXN0ZW5lcigpO1xuICBhZGRUaXRsZVN3aXBlTGlzdGVuZXIoKTtcblxuICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFwiRE9NQ29udGVudExvYWRlZFwiLCAoKSA9PiB7XG4gICAgY29uc3QgZmlsdGVyTWVudSA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIuZmlsdGVyLW1lbnVcIik7XG5cbiAgICBpZiAoZmlsdGVyTWVudSkge1xuICAgICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IHtcbiAgICAgICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IHtcbiAgICAgICAgICBmaWx0ZXJNZW51LmNsYXNzTGlzdC5yZW1vdmUoXCJuby10cmFuc2l0aW9uXCIpO1xuICAgICAgICB9KTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfSk7XG5cbiAgY29uc3QgYW5pbWF0ZSA9IEFuaW1hdGUoKTtcbn1cblxuY29uc3QgY29udHJvbGxlciA9IENvbnRyb2xsZXIoKTtcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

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