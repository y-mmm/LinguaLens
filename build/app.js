(function(){
    
    var $app_define_wrap$ = $app_define_wrap$ || function() {}
    var manifestJson = {"package":"com.lingualens.app","name":"语镜","versionName":"1.0.0","versionCode":1,"minPlatformVersion":1050,"icon":"/common/logo.png","features":[{"name":"system.media"},{"name":"system.device"},{"name":"system.file"},{"name":"system.wallpaper"},{"name":"system.vibrator"},{"name":"system.audio"}],"permissions":[{"origin":"*"}],"config":{"logLevel":"debug","designWidth":750},"router":{"entry":"pages/index","pages":{"pages/index":{"component":"index"}}},"display":{"titleBar":false,"fullScreen":true}}
    var createAppHandler = function() {
      return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/packager/lib/loaders/manifest-loader.js?path=c:\\Users\\adam\\LinguaLens\\src!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/babel-loader/lib/index.js?cwd=c:\\Users\\adam\\LinguaLens&cacheDirectory&comments=false&configFile=C:\\Users\\adam\\AppData\\Roaming\\npm\\node_modules\\hap-toolkit\\node_modules\\@hap-toolkit\\packager\\babel.config.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app.ux?uxType=app":
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/packager/lib/loaders/manifest-loader.js?path=c:\Users\adam\LinguaLens\src!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/babel-loader/lib/index.js?cwd=c:\Users\adam\LinguaLens&cacheDirectory&comments=false&configFile=C:\Users\adam\AppData\Roaming\npm\node_modules\hap-toolkit\node_modules\@hap-toolkit\packager\babel.config.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app.ux?uxType=app ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = function __scriptModule__ (module, exports, $app_require$){"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _default = exports.default = {
  onCreate() {
    console.log('应用已启动 —— 语镜 (LinguaLens) 万物次元绘本机');
  },
  onDestroy() {
    console.log('应用已销毁');
  }
};}

/***/ }),

/***/ "../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app.ux?uxType=app":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app.ux?uxType=app ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  "html": {
    "width": "100%",
    "height": "100%",
    "fontFamily": "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif",
    "backgroundColor": "#1a1a2e",
    "color": "#FFFFFF",
    "overflow": "hidden"
  },
  "body": {
    "width": "100%",
    "height": "100%",
    "fontFamily": "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif",
    "backgroundColor": "#1a1a2e",
    "color": "#FFFFFF",
    "overflow": "hidden"
  },
  ".gradient-bg": {
    "background": "{\"values\":[{\"type\":\"linearGradient\",\"directions\":[\"135deg\"],\"values\":[\"#1a1a2e 0%\",\"#16213e 50%\",\"#0f3460 100%\"]}]}"
  },
  ".glass-card": {
    "backgroundColor": "rgba(255,255,255,0.12)",
    "borderTopWidth": "1px",
    "borderRightWidth": "1px",
    "borderBottomWidth": "1px",
    "borderLeftWidth": "1px",
    "borderStyle": "solid",
    "borderTopColor": "rgba(255,255,255,0.25)",
    "borderRightColor": "rgba(255,255,255,0.25)",
    "borderBottomColor": "rgba(255,255,255,0.25)",
    "borderLeftColor": "rgba(255,255,255,0.25)",
    "borderRadius": "24px"
  },
  ".btn-base": {
    "display": "flex",
    "alignItems": "center",
    "justifyContent": "center",
    "borderTopWidth": "0px",
    "borderRightWidth": "0px",
    "borderBottomWidth": "0px",
    "borderLeftWidth": "0px",
    "borderRadius": "50%"
  },
  ".skeleton": {
    "backgroundColor": "rgba(255,255,255,0.06)",
    "borderRadius": "12px"
  },
  ".flex-center": {
    "display": "flex",
    "alignItems": "center",
    "justifyContent": "center"
  },
  ".flex-col": {
    "display": "flex",
    "flexDirection": "column"
  },
  ".text-center": {
    "textAlign": "center"
  },
  ".hidden": {
    "display": "none"
  }
}

/***/ }),

/***/ "./src/manifest.json":
/*!***************************!*\
  !*** ./src/manifest.json ***!
  \***************************/
/***/ ((module) => {

"use strict";
module.exports = JSON.parse('{"package":"com.lingualens.app","name":"语镜","versionName":"1.0.0","versionCode":1,"minPlatformVersion":1050,"icon":"/common/logo.png","features":[{"name":"system.media"},{"name":"system.device"},{"name":"system.file"},{"name":"system.wallpaper"},{"name":"system.vibrator"},{"name":"system.audio"}],"permissions":[{"origin":"*"}],"config":{"logLevel":"debug","designWidth":750},"router":{"entry":"pages/index","pages":{"pages/index":{"component":"index"}}},"display":{"titleBar":false,"fullScreen":true}}');

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry need to be wrapped in an IIFE because it need to be isolated against other modules in the chunk.
(() => {
/*!*******************************!*\
  !*** ./src/app.ux?uxType=app ***!
  \*******************************/

var $app_style$ = __webpack_require__(/*! !../../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./app.ux?uxType=app */ "../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app.ux?uxType=app")

var $app_script$ = __webpack_require__(/*! !../../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/packager/lib/loaders/manifest-loader.js?path=c:\Users\adam\LinguaLens\src!../../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/babel-loader/lib/index.js?cwd=c:\Users\adam\LinguaLens&cacheDirectory&comments=false&configFile=C:\Users\adam\AppData\Roaming\npm\node_modules\hap-toolkit\node_modules\@hap-toolkit\packager\babel.config.js!../../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./app.ux?uxType=app */ "../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/packager/lib/loaders/manifest-loader.js?path=c:\\Users\\adam\\LinguaLens\\src!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/babel-loader/lib/index.js?cwd=c:\\Users\\adam\\LinguaLens&cacheDirectory&comments=false&configFile=C:\\Users\\adam\\AppData\\Roaming\\npm\\node_modules\\hap-toolkit\\node_modules\\@hap-toolkit\\packager\\babel.config.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app.ux?uxType=app")

$app_define$('@app-application/app', [], function ($app_require$, $app_exports$, $app_module$) {
  
  $app_script$($app_module$, $app_exports$, $app_require$)
  if ($app_exports$.__esModule && $app_exports$.default) {
    $app_module$.exports = $app_exports$.default
  }
  $app_module$.exports.manifest = __webpack_require__(/*! ./manifest.json */ "./src/manifest.json")
  $app_module$.exports.style = { list: [ $app_style$ ] }
  
})
$app_bootstrap$('@app-application/app', { packagerVersion: "2.0.8" })

})();

/******/ })()
;
    };
    if (typeof window === "undefined") {
      return createAppHandler();
    }
    else {
      window.createAppHandler = createAppHandler
      // H5注入manifest以获取features
      global.manifest = manifestJson;
    }
  })();