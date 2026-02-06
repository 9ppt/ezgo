/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "./";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = 0);
/******/ })
/************************************************************************/
/******/ ({

/***/ 0:
/*!******************************************!*\
  !*** D:/uniappProduct/saas_shop/main.js ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


__webpack_require__(/*! uni-pages?{"type":"view"} */ 1);
// @ts-nocheck

function initView() {
  function injectStyles(context) {
    var style0 = __webpack_require__(/*! ./App.vue?vue&type=style&index=0&lang=css& */ 8212);
    if (style0.__inject__) style0.__inject__(context);
  }
  typeof injectStyles === 'function' && injectStyles();
  UniViewJSBridge.publishHandler('webviewReady');
}
if (typeof plus !== 'undefined') {
  initView();
} else {
  document.addEventListener('plusready', initView);
}

/***/ }),

/***/ 1:
/*!*************************************************************!*\
  !*** D:/uniappProduct/saas_shop/pages.json?{"type":"view"} ***!
  \*************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

throw new Error("Module build failed (from ./node_modules/@dcloudio/webpack-uni-pages-loader/lib/index.js):\nSyntaxError: Unexpected string in JSON at position 7876\n    at JSON.parse (<anonymous>)\n    at parseJson (D:\\downloads\\HBuilderX.4.55.2025030718\\HBuilderX\\plugins\\uniapp-cli\\node_modules\\@dcloudio\\uni-cli-shared\\lib\\json.js:17:20)\n    at parseManifestJson (D:\\downloads\\HBuilderX.4.55.2025030718\\HBuilderX\\plugins\\uniapp-cli\\node_modules\\@dcloudio\\uni-cli-shared\\lib\\manifest.js:35:10)\n    at Object.<anonymous> (D:\\downloads\\HBuilderX.4.55.2025030718\\HBuilderX\\plugins\\uniapp-cli\\node_modules\\@dcloudio\\webpack-uni-pages-loader\\lib\\index-new.js:66:24)\n    at Object.<anonymous> (D:\\downloads\\HBuilderX.4.55.2025030718\\HBuilderX\\plugins\\uniapp-cli\\node_modules\\@dcloudio\\webpack-uni-pages-loader\\lib\\index.js:55:35)");

/***/ }),

/***/ 16:
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
// css base code, injected by the css-loader
// eslint-disable-next-line func-names
module.exports = function (useSourceMap) {
  var list = []; // return the list of modules as css string

  list.toString = function toString() {
    return this.map(function (item) {
      var content = cssWithMappingToString(item, useSourceMap);

      if (item[2]) {
        return "@media ".concat(item[2], " {").concat(content, "}");
      }

      return content;
    }).join('');
  }; // import a list of modules into the list
  // eslint-disable-next-line func-names


  list.i = function (modules, mediaQuery, dedupe) {
    if (typeof modules === 'string') {
      // eslint-disable-next-line no-param-reassign
      modules = [[null, modules, '']];
    }

    var alreadyImportedModules = {};

    if (dedupe) {
      for (var i = 0; i < this.length; i++) {
        // eslint-disable-next-line prefer-destructuring
        var id = this[i][0];

        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }

    for (var _i = 0; _i < modules.length; _i++) {
      var item = [].concat(modules[_i]);

      if (dedupe && alreadyImportedModules[item[0]]) {
        // eslint-disable-next-line no-continue
        continue;
      }

      if (mediaQuery) {
        if (!item[2]) {
          item[2] = mediaQuery;
        } else {
          item[2] = "".concat(mediaQuery, " and ").concat(item[2]);
        }
      }

      list.push(item);
    }
  };

  return list;
};

function cssWithMappingToString(item, useSourceMap) {
  var content = item[1] || ''; // eslint-disable-next-line prefer-destructuring

  var cssMapping = item[3];

  if (!cssMapping) {
    return content;
  }

  if (useSourceMap && typeof btoa === 'function') {
    var sourceMapping = toComment(cssMapping);
    var sourceURLs = cssMapping.sources.map(function (source) {
      return "/*# sourceURL=".concat(cssMapping.sourceRoot || '').concat(source, " */");
    });
    return [content].concat(sourceURLs).concat([sourceMapping]).join('\n');
  }

  return [content].join('\n');
} // Adapted from convert-source-map (MIT)


function toComment(sourceMap) {
  // eslint-disable-next-line no-undef
  var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap))));
  var data = "sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(base64);
  return "/*# ".concat(data, " */");
}

/***/ }),

/***/ 17:
/*!********************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/app-vue-style-loader/lib/addStylesClient.js ***!
  \********************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return addStylesClient; });
/* harmony import */ var _listToStyles__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./listToStyles */ 18);
/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
  Modified by Evan You @yyx990803
*/



var hasDocument = typeof document !== 'undefined'

if (typeof DEBUG !== 'undefined' && DEBUG) {
  if (!hasDocument) {
    throw new Error(
    'vue-style-loader cannot be used in a non-browser environment. ' +
    "Use { target: 'node' } in your Webpack config to indicate a server-rendering environment."
  ) }
}

/*
type StyleObject = {
  id: number;
  parts: Array<StyleObjectPart>
}

type StyleObjectPart = {
  css: string;
  media: string;
  sourceMap: ?string
}
*/

var stylesInDom = {/*
  [id: number]: {
    id: number,
    refs: number,
    parts: Array<(obj?: StyleObjectPart) => void>
  }
*/}

var head = hasDocument && (document.head || document.getElementsByTagName('head')[0])
var singletonElement = null
var singletonCounter = 0
var isProduction = false
var noop = function () {}
var options = null
var ssrIdKey = 'data-vue-ssr-id'

// Force single-tag solution on IE6-9, which has a hard limit on the # of <style>
// tags it will allow on a page
var isOldIE = typeof navigator !== 'undefined' && /msie [6-9]\b/.test(navigator.userAgent.toLowerCase())

function addStylesClient (parentId, list, _isProduction, _options) {
  isProduction = _isProduction

  options = _options || {}

  var styles = Object(_listToStyles__WEBPACK_IMPORTED_MODULE_0__["default"])(parentId, list)
  addStylesToDom(styles)

  return function update (newList) {
    var mayRemove = []
    for (var i = 0; i < styles.length; i++) {
      var item = styles[i]
      var domStyle = stylesInDom[item.id]
      domStyle.refs--
      mayRemove.push(domStyle)
    }
    if (newList) {
      styles = Object(_listToStyles__WEBPACK_IMPORTED_MODULE_0__["default"])(parentId, newList)
      addStylesToDom(styles)
    } else {
      styles = []
    }
    for (var i = 0; i < mayRemove.length; i++) {
      var domStyle = mayRemove[i]
      if (domStyle.refs === 0) {
        for (var j = 0; j < domStyle.parts.length; j++) {
          domStyle.parts[j]()
        }
        delete stylesInDom[domStyle.id]
      }
    }
  }
}

function addStylesToDom (styles /* Array<StyleObject> */) {
  for (var i = 0; i < styles.length; i++) {
    var item = styles[i]
    var domStyle = stylesInDom[item.id]
    if (domStyle) {
      domStyle.refs++
      for (var j = 0; j < domStyle.parts.length; j++) {
        domStyle.parts[j](item.parts[j])
      }
      for (; j < item.parts.length; j++) {
        domStyle.parts.push(addStyle(item.parts[j]))
      }
      if (domStyle.parts.length > item.parts.length) {
        domStyle.parts.length = item.parts.length
      }
    } else {
      var parts = []
      for (var j = 0; j < item.parts.length; j++) {
        parts.push(addStyle(item.parts[j]))
      }
      stylesInDom[item.id] = { id: item.id, refs: 1, parts: parts }
    }
  }
}

function createStyleElement () {
  var styleElement = document.createElement('style')
  styleElement.type = 'text/css'
  head.appendChild(styleElement)
  return styleElement
}

function addStyle (obj /* StyleObjectPart */) {
  var update, remove
  var styleElement = document.querySelector('style[' + ssrIdKey + '~="' + obj.id + '"]')

  if (styleElement) {
    if (isProduction) {
      // has SSR styles and in production mode.
      // simply do nothing.
      return noop
    } else {
      // has SSR styles but in dev mode.
      // for some reason Chrome can't handle source map in server-rendered
      // style tags - source maps in <style> only works if the style tag is
      // created and inserted dynamically. So we remove the server rendered
      // styles and inject new ones.
      styleElement.parentNode.removeChild(styleElement)
    }
  }

  if (isOldIE) {
    // use singleton mode for IE9.
    var styleIndex = singletonCounter++
    styleElement = singletonElement || (singletonElement = createStyleElement())
    update = applyToSingletonTag.bind(null, styleElement, styleIndex, false)
    remove = applyToSingletonTag.bind(null, styleElement, styleIndex, true)
  } else {
    // use multi-style-tag mode in all other cases
    styleElement = createStyleElement()
    update = applyToTag.bind(null, styleElement)
    remove = function () {
      styleElement.parentNode.removeChild(styleElement)
    }
  }

  update(obj)

  return function updateStyle (newObj /* StyleObjectPart */) {
    if (newObj) {
      if (newObj.css === obj.css &&
          newObj.media === obj.media &&
          newObj.sourceMap === obj.sourceMap) {
        return
      }
      update(obj = newObj)
    } else {
      remove()
    }
  }
}

var replaceText = (function () {
  var textStore = []

  return function (index, replacement) {
    textStore[index] = replacement
    return textStore.filter(Boolean).join('\n')
  }
})()

function applyToSingletonTag (styleElement, index, remove, obj) {
  var css = remove ? '' : processCss(obj.css) // fixed by xxxxxx

  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = replaceText(index, css)
  } else {
    var cssNode = document.createTextNode(css)
    var childNodes = styleElement.childNodes
    if (childNodes[index]) styleElement.removeChild(childNodes[index])
    if (childNodes.length) {
      styleElement.insertBefore(cssNode, childNodes[index])
    } else {
      styleElement.appendChild(cssNode)
    }
  }
}

function applyToTag (styleElement, obj) {
  var css = processCss(obj.css) // fixed by xxxxxx
  var media = obj.media
  var sourceMap = obj.sourceMap

  if (media) {
    styleElement.setAttribute('media', media)
  }
  if (options.ssrId) {
    styleElement.setAttribute(ssrIdKey, obj.id)
  }

  if (sourceMap) {
    // https://developer.chrome.com/devtools/docs/javascript-debugging
    // this makes source maps inside style tags work properly in Chrome
    css += '\n/*# sourceURL=' + sourceMap.sources[0] + ' */'
    // http://stackoverflow.com/a/26603875
    css += '\n/*# sourceMappingURL=data:application/json;base64,' + btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))) + ' */'
  }

  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = css
  } else {
    while (styleElement.firstChild) {
      styleElement.removeChild(styleElement.firstChild)
    }
    styleElement.appendChild(document.createTextNode(css))
  }
}

//fixed by xxxxxx
var UPX_RE = /\b([+-]?\d+(\.\d+)?)[r|u]px\b/g
var VAR_STATUS_BAR_HEIGHT = /var\(--status-bar-height\)/gi
var VAR_WINDOW_TOP = /var\(--window-top\)/gi
var VAR_WINDOW_BOTTOM = /var\(--window-bottom\)/gi
var VAR_WINDOW_LEFT = /var\(--window-left\)/gi
var VAR_WINDOW_RIGHT = /var\(--window-right\)/gi

var statusBarHeight = false
function processCss(css) {
	if (!uni.canIUse('css.var')) { //不支持 css 变量
    if (statusBarHeight === false) {
      statusBarHeight = plus.navigator.getStatusbarHeight()
    }
		var offset = {
            statusBarHeight: statusBarHeight,
            top: window.__WINDOW_TOP || 0,
            bottom: window.__WINDOW_BOTTOM || 0
        }
		css = css.replace(VAR_STATUS_BAR_HEIGHT, offset.statusBarHeight + 'px')
			.replace(VAR_WINDOW_TOP, offset.top + 'px')
			.replace(VAR_WINDOW_BOTTOM, offset.bottom + 'px')
            .replace(VAR_WINDOW_LEFT, '0px')
            .replace(VAR_WINDOW_RIGHT, '0px')
	}
  return css.replace(/\{[\s\S]+?\}|@media.+?\{/g, function (css) {
    return css.replace(UPX_RE, function (a, b) {
      return uni.upx2px(b) + 'px'
    })
  })
}


/***/ }),

/***/ 18:
/*!*****************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/app-vue-style-loader/lib/listToStyles.js ***!
  \*****************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return listToStyles; });
/**
 * Translates the list format produced by css-loader into something
 * easier to manipulate.
 */
function listToStyles (parentId, list) {
  var styles = []
  var newStyles = {}
  for (var i = 0; i < list.length; i++) {
    var item = list[i]
    var id = item[0]
    var css = item[1]
    var media = item[2]
    var sourceMap = item[3]
    var part = {
      id: parentId + ':' + i,
      css: css,
      media: media,
      sourceMap: sourceMap
    }
    if (!newStyles[id]) {
      styles.push(newStyles[id] = { id: id, parts: [part] })
    } else {
      newStyles[id].parts.push(part)
    }
  }
  return styles
}


/***/ }),

/***/ 2871:
/*!**************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/lib/app-plus/getUrl.js ***!
  \**************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


module.exports = function (url, options) {
  if (!options) {
    // eslint-disable-next-line no-param-reassign
    options = {}
  } // eslint-disable-next-line no-underscore-dangle, no-param-reassign

  url = url && url.__esModule ? url.default : url
  var isAbsoluteFile = false
  if (typeof url !== 'string') {
    if (url.protocol && url.protocol === 'file:' && url.pathname) {
      isAbsoluteFile = true
      url = url.pathname
    } else {
      return url
    }
  } // If url is already wrapped in quotes, remove them

  if (/^['"].*['"]$/.test(url)) {
    // eslint-disable-next-line no-param-reassign
    url = url.slice(1, -1)
  }

  if (options.hash) {
    // eslint-disable-next-line no-param-reassign
    url += options.hash
  } // Should url be wrapped?
  // See https://drafts.csswg.org/css-values-3/#urls

  if (/["'() \t\n]/.test(url) || options.needQuotes) {
    return '"'.concat(url.replace(/"/g, '\\"').replace(/\n/g, '\\n'), '"')
  }
  if (isAbsoluteFile) {
    return url
  }
  if (url.indexOf('/') === 0) {
    return url.substr(1)
  }
  return url
}


/***/ }),

/***/ 8212:
/*!***************************************************************************!*\
  !*** D:/uniappProduct/saas_shop/App.vue?vue&type=style&index=0&lang=css& ***!
  \***************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_App_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../downloads/HBuilderX.4.55.2025030718/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/app-vue-style-loader??ref--6-oneOf-1-0!../../downloads/HBuilderX.4.55.2025030718/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../downloads/HBuilderX.4.55.2025030718/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../downloads/HBuilderX.4.55.2025030718/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../downloads/HBuilderX.4.55.2025030718/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../downloads/HBuilderX.4.55.2025030718/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../downloads/HBuilderX.4.55.2025030718/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!./App.vue?vue&type=style&index=0&lang=css& */ 8213);
/* harmony import */ var _downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_App_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_App_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_App_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_App_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_app_vue_style_loader_index_js_ref_6_oneOf_1_0_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_downloads_HBuilderX_4_55_2025030718_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_view_style_js_App_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 8213:
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/app-vue-style-loader??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!D:/uniappProduct/saas_shop/App.vue?vue&type=style&index=0&lang=css& ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(/*! !../../downloads/HBuilderX.4.55.2025030718/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../downloads/HBuilderX.4.55.2025030718/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../downloads/HBuilderX.4.55.2025030718/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../downloads/HBuilderX.4.55.2025030718/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../downloads/HBuilderX.4.55.2025030718/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../downloads/HBuilderX.4.55.2025030718/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!./App.vue?vue&type=style&index=0&lang=css& */ 8214);
if(content.__esModule) content = content.default;
if(typeof content === 'string') content = [[module.i, content, '']];
if(content.locals) module.exports = content.locals;
// add the styles to the DOM
var add = __webpack_require__(/*! ../../downloads/HBuilderX.4.55.2025030718/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/app-vue-style-loader/lib/addStylesClient.js */ 17).default
var update = add("99d59cc6", content, false, {"sourceMap":false,"shadowMode":false});
// Hot Module Replacement
if(false) {}

/***/ }),

/***/ 8214:
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/view/style.js!D:/uniappProduct/saas_shop/App.vue?vue&type=style&index=0&lang=css& ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../downloads/HBuilderX.4.55.2025030718/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/runtime/api.js */ 16);
var ___CSS_LOADER_GET_URL_IMPORT___ = __webpack_require__(/*! ../../downloads/HBuilderX.4.55.2025030718/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/lib/app-plus/getUrl.js */ 2871);
var ___CSS_LOADER_URL_IMPORT_0___ = __webpack_require__(/*! ./iconfont.woff?t=1616549770830 */ 8215);
var ___CSS_LOADER_URL_IMPORT_1___ = __webpack_require__(/*! ./iconfont.ttf?t=1616549770830 */ 8216);
exports = ___CSS_LOADER_API_IMPORT___(false);
var ___CSS_LOADER_URL_REPLACEMENT_0___ = ___CSS_LOADER_GET_URL_IMPORT___(___CSS_LOADER_URL_IMPORT_0___);
var ___CSS_LOADER_URL_REPLACEMENT_1___ = ___CSS_LOADER_GET_URL_IMPORT___(___CSS_LOADER_URL_IMPORT_1___);
// Module
exports.push([module.i, "uni-view{box-sizing: border-box;overflow:visible}\nuni-text{box-sizing: border-box;}\nuni-input{box-sizing: border-box;}\nuni-image{box-sizing: border-box;}\nuni-picker{box-sizing: border-box;}\nuni-icon{box-sizing: border-box;}\nuni-label{box-sizing: border-box;}\nuni-textarea{box-sizing: border-box;}\nuni-video{box-sizing: border-box;}\nuni-scroll-view{box-sizing: border-box;}\nbody{font-size:28rpx;background:#f6f6f6}\nuni-button {padding-left: 0;padding-right: 0;background-color: transparent;font-size: 28rpx;border:0;border-radius: 0;overflow: visible;}\nuni-button::after {border: none;}\n.button-view {text-align: left;font-size: 28rpx;line-height: 1.4;}\n.button-view::after {width: 0;height: 0;}\n.button-view-hover {background-color: transparent;}\n.tabbarbot{bottom:110rpx !important}\n@supports (bottom: env(safe-area-inset-bottom)){\n.tabbarbot{margin-bottom:env(safe-area-inset-bottom);}\n}\n@supports (bottom: env(safe-area-inset-bottom)){\n.notabbarbot{padding-bottom:env(safe-area-inset-bottom) !important;}\n}\n@supports (bottom: env(safe-area-inset-bottom)){\n.notabbarbot2{bottom:env(safe-area-inset-bottom) !important;}\n}\n.flex {display: flex;}\n.flex1 {flex-grow: 1;flex-shrink: 1;}\n.flex0 {flex-grow: 0;flex-shrink: 0;}\n.flex-row {display: flex;flex-direction: row;}\n.flex-col{display: flex;flex-direction: column;}\n.flex-x-center{display: flex;justify-content: center;}\n.flex-y-center{display: flex;align-items: center;}\n.flex-y-bottom{display: flex;align-items: flex-end;}\n.flex-bt{display: -webkit-flex;display: box;display: flexbox;display: flex;flex-direction: row;justify-content: space-between;}\n.flex-aw{display: -webkit-flex;display: box;display: flexbox;display: flex;flex-direction: row;justify-content: space-around;}\n.flex-xy-center{display: flex;align-items: center;justify-content: center;}\n.flex-x-bottom{display: flex;justify-content: flex-end;}\n.flex-wp{display: -webkit-flex;display: box;display: flexbox;display: flex;flex-wrap: wrap;}\n.popup__container{position: fixed;bottom: 0;left: 0;right: 0;width:100%;height:auto;z-index:10;background:#fff}\n.popup__overlay{position: fixed;bottom: 0;left: 0;right: 0;width:100%;height: 100%;z-index: 11;opacity:0.3;background:#000}\n.popup__modal{width: 100%;position: absolute;bottom: 0;color: #3d4145;overflow-x: hidden;overflow-y: hidden;opacity:1;padding-bottom:20rpx;background: #fff;border-radius:20rpx 20rpx 0 0;z-index:12;min-height:600rpx;max-height:1000rpx;}\n.popup__title{text-align: center;padding:30rpx;position:relative}\n.popup__title-text{font-size:32rpx}\n.popup__close{position:absolute;top:34rpx;right:34rpx}\n.popup__content{width:100%;max-height:880rpx;overflow-y:scroll;padding:20rpx 0;}\n.wxfaceimg{width:50rpx;height:50rpx}\n.copyright{width:100%;line-height:40rpx;color:#C9C9C9;font-size:26rpx;text-align:center;white-space:pre;padding:30rpx 0}\n.give-coupon { width: 100%; height: 100%; position: absolute; left: 0; top: 0; z-index: 2000; background-color: rgba(0, 0, 0, 0.5);\n}\n.give-coupon .coupon-block { margin-top: -140rpx; position: relative;\n}\n.give-coupon .coupon-info { width: 559rpx; border-radius: 0 0 30rpx 30rpx; background-color: #fff; margin-top: -20rpx; padding: 20rpx 0 20rpx 0;\n}\n.give-coupon .coupon-one { width: 100%; height: 164rpx; margin-bottom: 10rpx;\n}\n.give-coupon .coupon-bg { width: 514rpx; height: 164rpx; border-radius: 10rpx; box-shadow: 2rpx 2rpx 30rpx #ddd; padding: 14rpx;\n}\n.give-coupon .coupon-bg-1 { width: 100%; height: 100%; border: 2rpx #ff4544 dashed; border-radius: 10rpx; padding: 0 20rpx;\n}\n.give-coupon .coupon-del { position: absolute; right: 34rpx; top: 224rpx; width: 90rpx; height: 90rpx;\n}\n.give-coupon .coupon-del uni-image{ width: 30rpx; height: 30rpx;\n}\n.give-coupon .coupon-text { color: #707070; margin-top: 24rpx; margin-bottom: 34rpx; font-size: 9pt;\n}\n.give-coupon .coupon-text::before { content: ' '; margin-right: 32rpx; width: 50rpx; height: 1rpx; background-color: #707070; overflow: hidden; margin-top: 21rpx;\n}\n.give-coupon .coupon-text::after { content: ' '; margin-left: 32rpx; width: 50rpx; height: 1rpx; background-color: #707070; overflow: hidden; margin-top: 21rpx;\n}\n.give-coupon .coupon-btn { position: relative;margin:0 auto;width:340rpx;height:70rpx;line-height:70rpx;background:linear-gradient(90deg,#F9475F,#EF155B);color:#fff;border-radius:40rpx;margin-top:20rpx}\n.give-coupon .coupon-btn uni-image { width: 374rpx; height: 96rpx;\n}\n.give-coupon .coupon-get{ margin-top: 4rpx; margin-bottom: 20rpx; color: #ff4544; font-size: 13pt;\n}\n.give-coupon .coupon-coupon{width:100%;display:flex;padding:0 20rpx;margin:10rpx 0;position: relative;}\n.give-coupon .coupon-coupon .pt_img1{background:url(data:image/svg+xml;base64,PHN2ZyBpZD0i5Zu+5bGCXzEiIGRhdGEtbmFtZT0i5Zu+5bGCIDEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgdmlld0JveD0iMCAwIDI3IDEzMCI+PGRlZnM+PHN0eWxlPi5jbHMtMXtmaWxsOiM3M2FmNjA7fTwvc3R5bGU+PC9kZWZzPjx0aXRsZT7nu7/oibJfMjwvdGl0bGU+PHBhdGggY2xhc3M9ImNscy0xIiBkPSJNMzkuNSw0Ny43NlY2MS42MmE1LDUsMCwwLDEsMCw5LjgydjMuMzhhNSw1LDAsMCwxLDAsOS44MlY4OGE1LDUsMCwwLDEsMCw5LjgydjMuMzlhNSw1LDAsMCwxLDAsOS44MnYzLjM5YTUsNSwwLDAsMSwwLDkuODJ2My4zOWE1LDUsMCwwLDEsMCw5LjgydjMuMzlhNSw1LDAsMCwxLDAsOS44MnYzLjM4YTUsNSwwLDAsMSwwLDkuODJ2MTMuODdoMjd2LTEzMFoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zOS41IC00Ny43NikiLz48L3N2Zz4=);background-size: 147%;height:140rpx;border-bottom-left-radius:16rpx;border-top-left-radius:16rpx;width:4%}\n.give-coupon .coupon-coupon .pt_img2{background:url(data:image/svg+xml;base64,PHN2ZyBpZD0i5Zu+5bGCXzEiIGRhdGEtbmFtZT0i5Zu+5bGCIDEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgdmlld0JveD0iMCAwIDI3IDEzMCI+PGRlZnM+PHN0eWxlPi5jbHMtMXtmaWxsOiM2ZmM1ZmE7fTwvc3R5bGU+PC9kZWZzPjx0aXRsZT7ok53oibJfMTwvdGl0bGU+PHBhdGggY2xhc3M9ImNscy0xIiBkPSJNMCwwVjEzLjg2YTUsNSwwLDAsMSw0LjEsNC45MUE1LDUsMCwwLDEsMCwyMy42OHYzLjM5QTUsNSwwLDAsMSw0LjEsMzIsNSw1LDAsMCwxLDAsMzYuODl2My4zOWE1LDUsMCwwLDEsNC4xLDQuOTFBNSw1LDAsMCwxLDAsNTAuMXYzLjM5QTUsNSwwLDAsMSw0LjEsNTguNCw1LDUsMCwwLDEsMCw2My4zMXYzLjM4QTUsNSwwLDAsMSw0LjEsNzEuNiw1LDUsMCwwLDEsMCw3Ni41MVY3OS45YTUsNSwwLDAsMSw0LjEsNC45MUE1LDUsMCwwLDEsMCw4OS43MnYzLjM5QTUsNSwwLDAsMSw0LjEsOTgsNSw1LDAsMCwxLDAsMTAyLjkzdjMuMzlhNSw1LDAsMCwxLDQuMSw0LjkxQTUsNSwwLDAsMSwwLDExNi4xNFYxMzBIMjdWMFoiLz48L3N2Zz4=);background-size: 147%;height:140rpx;border-bottom-left-radius:16rpx;border-top-left-radius:16rpx;width:4%}\n.give-coupon .coupon-coupon .pt_left{background: #73af60;height:140rpx;color: #FFF;padding-bottom:20rpx;padding-right:10rpx;width:30%;display:flex;flex-direction:column;align-items:center;justify-content:center}\n.give-coupon .coupon-coupon .pt_left.bg2{background:#6fc5fa}\n.give-coupon .coupon-coupon .pt_left .f1{font-size:34rpx;text-align:center}\n.give-coupon .coupon-coupon .pt_left .t0{padding-right:10rpx;}\n.give-coupon .coupon-coupon .pt_left .t1{font-size:46rpx;}\n.give-coupon .coupon-coupon .pt_left .t2{padding-left:10rpx}\n.give-coupon .coupon-coupon .pt_left .f2{font-size:24rpx;text-align:center;overflow:hidden}\n.give-coupon .coupon-coupon .pt_right{background: #fff;width:66%;display:flex;height:140rpx;text-align: left;padding:20rpx 30rpx;border-top-right-radius:16rpx;border-bottom-right-radius:16rpx;position:relative}\n.give-coupon .coupon-coupon .pt_right .f1{flex-grow: 1;flex-shrink: 1;}\n.give-coupon .coupon-coupon .pt_right .f1 .t1{font-size:36rpx;color:#2c3e50;height:40rpx;line-height: 40rpx;overflow: hidden;}\n.give-coupon .coupon-coupon .pt_right .f1 .t2{height:60rpx;line-height:60rpx;font-size:24rpx;color:#727272;}\n.give-coupon .coupon-coupon .pt_right .f1 .t2_1{height:40rpx;line-height:40rpx}\n.give-coupon .coupon-coupon .pt_right .f1 .t3{font-size:24rpx;color:#2c3e50}\n.give-coupon .coupon-coupon .pt_right .f1 .t4{font-size:24rpx;color:#555555}\n.give-coupon .coupon-coupon .pt_right .btn{position:absolute;right:30rpx;top:50%;margin-top:-25rpx;border-radius:25rpx;width:140rpx;height:50rpx;line-height:50rpx;background:#07c160;color:#fff;}\n.give-coupon .coupon_num{position:absolute;top:50rpx;right:30rpx;font-size:30rpx}\n.sharetypecontent{ height:250rpx;width:710rpx;margin:20rpx;display:flex;padding:50rpx;align-items:flex-end;justify-content:center;}\n.sharetypecontent .f1{ color:#51c332;width:50%;height:150rpx;display:flex;flex-direction:column;align-items:center;background:#fff;font-size:28rpx;border:0}\n.sharetypecontent uni-button::after{border:0}\n.sharetypecontent .f1 .img{width:90rpx;height:90rpx}\n.sharetypecontent .f2{ color:#51c332;width:50%;display:flex;flex-direction:column;align-items:center}\n.sharetypecontent .f2 .img{width:90rpx;height:90rpx}\n.sharetypecontent .t1{height:60rpx;line-height:60rpx;color:#666}\n.posterDialog{ position:fixed;display: flex;align-items: center;justify-content: center;z-index:9;width:100%;height:100%;background:rgba(0,0,0,0.8);top:var(--window-top);left:0}\n.posterDialog .main{ width:80%;margin:60rpx 10% 30rpx 10%;background:#fff;position:relative;border-radius:20rpx}\n.posterDialog .close{ position:absolute;padding:20rpx;top:0;right:0}\n.posterDialog .close .img{ width:32rpx;height:32rpx;}\n.posterDialog .content{ width:100%;padding:70rpx 20rpx 30rpx 20rpx;color:#333;font-size:30rpx;text-align:center}\n.posterDialog .content .img{width:540rpx;height:960rpx}\n.linkDialog {background:rgba(0,0,0,0.4);z-index:11;}\n.linkDialog .main{ width: 90%; position: fixed; top: 50%; left: 50%; margin: 0;-webkit-transform: translate(-50%,-50%);transform: translate(-50%,-50%);}\n.linkDialog .title {font-weight: bold;margin-bottom: 30rpx;}\n.linkDialog .row {display: flex; height:80rpx;line-height: 80rpx; padding: 0 16rpx;}\n.linkDialog .row .f1 {width: 40%; text-align: left;}\n.linkDialog .row .f2 {width: 60%; height:80rpx;line-height: 80rpx;text-align: right;align-items:center;}\n.linkDialog .image{width: 28rpx; height: 28rpx; margin-left: 8rpx;margin-top: 2rpx;}\n.linkDialog .copyicon {width: 28rpx; height: 28rpx; margin-left: 8rpx; position: relative; top: 4rpx;}\n.layui-imgbox-close{position: absolute;display: block;width:32rpx;height:32rpx;right:-16rpx;top:-16rpx;z-index:10;color:#999;font-size:32rpx;border-radius:50%;background: #fff;}\n.layui-imgbox-close uni-image{width:100%;height:100%;}\r\n/* buydialog-xxx  组件公共样式*/\n.buydialog-mask{position: fixed; top: 0px; left: 0px; width: 100%; background: rgba(0,0,0,0.5); bottom: 0px;z-index:10;}\n.buydialog{ position: fixed; width: 100%; left: 0px; bottom: 0px; background: #fff;z-index:11;border-radius:20rpx 20rpx 0px 0px}\n.buydialog .close{ position: absolute; top: 0; right: 0;padding:20rpx;z-index:12}\n.buydialog .close .image{ width: 30rpx; height:30rpx;\n}\n.buydialog .title{ width: 94%;position: relative; margin: 0 3%; padding:15rpx 0 0 0; border-bottom:0;}\n.buydialog .title .img{width: 160rpx; height: 160rpx; border-radius: 10rpx; border: 0 #e5e5e5 solid;background-color: #fff;flex-shrink: 0;margin-right: 15rpx;}\n.buydialog .title .price{ width:100%;font-size: 36rpx;color: #FC4343;overflow: hidden;}\n.buydialog .title .price .t1{ font-size:26rpx}\n.buydialog .title .price .t2{ font-size:26rpx;text-decoration:line-through;color:#aaa; margin-left: 6rpx;}\n.buydialog .title .price .t1-m{margin-left: 10rpx;font-size: 30rpx;}\n.buydialog .title .choosename{ width: 100%;font-size: 24rpx;height: 42rpx;line-height:42rpx;color:#888888}\n.buydialog .title .stock{ width: 100%;font-size: 24rpx;height: 42rpx;line-height:42rpx;color:#888888}\n.buydialog .guigelist{ width: 94%; position: relative; margin: 0 3%; padding:0px 0px 40rpx 0px; border-bottom: 0;\n}\n.buydialog .guigelist .name{ height:70rpx; line-height: 70rpx;}\n.buydialog .guigelist .item{ font-size: 30rpx;color: #333;flex-wrap:wrap}\n.buydialog .guigelist .item2{ height: auto;min-height:60rpx;line-height:60rpx;margin-bottom:4px;border:0; border-radius:4rpx; padding:0 40rpx;color:#666666; margin-right: 10rpx; font-size:26rpx;background:#F4F4F4}\n.buydialog .guigelist .on{color:#FC4343;background:rgba(252,67,67,0.1);font-weight:bold}\n.buydialog .buynum{ width: 94%; position: relative; margin: 0 3%; padding:10px 0px 10px 0px;\n}\n.buydialog .addnum {font-size: 30rpx;color: #666;width:auto;display:flex;align-items:center}\n.buydialog .addnum .plus {width:65rpx;height:48rpx;background:#F6F8F7;display:flex;align-items:center;justify-content:center}\n.buydialog .addnum .minus {width:65rpx;height:48rpx;background:#F6F8F7;display:flex;align-items:center;justify-content:center}\n.buydialog .addnum .img{width:24rpx;height:24rpx}\n.buydialog .addnum .input{flex:1;width:50rpx;border:0;text-align:center;color:#2B2B2B;font-size:28rpx;margin: 0 15rpx;}\n.buydialog .tips-text{display:inline-block;margin-top:20rpx;margin-bottom:10rpx;border-radius:10rpx;font-size:20rpx;height:44rpx;line-height:44rpx;padding:0 20rpx}\n.buydialog .op{width:90%;margin:20rpx 5%;border-radius:36rpx;overflow:hidden;display:flex;margin-top:60rpx;}\n.buydialog .addcart{flex:1;height:72rpx; line-height: 72rpx; color: #fff; border-radius: 0px; border: none;font-size:28rpx;font-weight:bold}\n.buydialog .tobuy{flex:1;height: 72rpx; line-height: 72rpx; color: #fff; border-radius: 0px; border: none;font-size:28rpx;font-weight:bold}\n.buydialog .nostock{flex:1;height: 72rpx; line-height: 72rpx; background:#aaa; color: #fff; border-radius: 0px; border: none;}\n.glassinfo{width: 94%;margin: 10rpx 3% 0 3%;color: #333;display: flex;justify-content: space-between;align-items: center;padding: 12rpx;background: #f4f4f4;border-radius: 10rpx;font-size: 34rpx;}\n.glassinfo .g-title{font-weight: bold;}\n.glassinfo uni-image{width: 42rpx;height: 42rpx;padding-top: 10rpx;}\n.description{width: 100%;font-size: 24rpx;height: 42rpx;line-height: 42rpx;color: #888888;}\n.member{padding: 5rpx 0;width: 100%;}\n.member_module{position: relative;border-radius: 8rpx;border: 1rpx solid #fff;overflow: hidden;box-sizing: content-box;}\n.member_lable{height: 100%;font-size: 22rpx;color: #fff;background: #fff;padding: 0 15rpx;}\n.member_value{padding: 0 15rpx;font-size: 30rpx;color: #fff;}\r\n/*商城加料 css*/\n.buydialog .jialiao{ width: 92%; position: relative; margin: 0 4%; padding:0px 0px 0rpx 0px; border-bottom: 0;\n}\n.buydialog .jialiao .name{height: 70rpx;line-height: 70rpx;margin-top: 20rpx;}\n.buydialog .jialiao .item{ font-size: 30rpx;flex-wrap: wrap;}\n.buydialog .jialiao .jlitem{width: 48%;line-height:60rpx;margin-bottom:20rpx; border-radius:20rpx; color:#666666;  font-size:26rpx;border: 1px solid #eee;display: flex;padding: 10rpx 10rpx;align-items: center;position: relative;}\n.buydialog .jialiao .jlitem:nth-child(2n){margin-left: 3%;}\n.buydialog .jialiao .jlitem .addsub{width: 45rpx;height: 45rpx;border-radius: 50%;display:flex;align-items:center;justify-content:center;line-height: 45rpx;}\n.buydialog .jialiao .jlitem .img{width:24rpx;height:24rpx}\n.buydialog .jialiao .jlitem  .text{width: 65%;text-align: center;word-break: keep-all}\n.buydialog .jialiao .jlitem .jlnum{width: 35rpx;height: 35rpx;position: absolute;top: -12rpx;right: -10rpx;border-radius: 10rpx 10rpx 10rpx 0;color: #fff;text-align: center;line-height: 35rpx;}\n@font-face {font-family: \"iconfont\";\r\n  src: url('data:application/x-font-woff2;charset=utf-8;base64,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') format('woff2'),\r\n  url(" + ___CSS_LOADER_URL_REPLACEMENT_0___ + ") format('woff'),\r\n  url(" + ___CSS_LOADER_URL_REPLACEMENT_1___ + ") format('truetype'); /* chrome, firefox, opera, Safari, Android, iOS 4.2+ */\n}\n.iconfont {\r\n  font-family: \"iconfont\" !important;\r\n  font-size: 16px;\r\n  font-style: normal;\r\n  -webkit-font-smoothing: antialiased;\r\n  -moz-osx-font-smoothing: grayscale;\n}\n.iconyouhuiquanxia:before {\r\n  content: \"\\e60d\";\n}\n.iconyouhuiquanzhong:before {\r\n  content: \"\\e60c\";\n}\n.iconyouhuiquan:before {\r\n  content: \"\\e60b\";\n}\n.iconjiantou:before {\r\n  content: \"\\e60a\";\n}\n.icondingwei:before {\r\n  content: \"\\e608\";\n}\n.icontuikuandingdan:before {\r\n  content: \"\\e607\";\n}\n.iconyiwancheng:before {\r\n  content: \"\\e606\";\n}\n.icondaishouhuo:before {\r\n  content: \"\\e605\";\n}\n.icondaifahuo:before {\r\n  content: \"\\e604\";\n}\n.icondaifukuan:before {\r\n  content: \"\\e603\";\n}\n.iconchenggong:before {\r\n  content: \"\\e668\";\n}\n.icondaoxu:before {\r\n  content: \"\\e602\";\n}\n.iconshaixuan:before {\r\n  content: \"\\e6ad\";\n}\n.iconshangla:before {\r\n  content: \"\\e609\";\n}\n.icon_gouwuche:before {\r\n  content: \"\\e618\";\n}\n.iconsearchsousuo:before {\r\n  content: \"\\e6e0\";\n}\r\n/**\r\n * author: Di (微信小程序开发工程师)\r\n * organization: WeAppDev(微信小程序开发论坛)(http://weappdev.com)\r\n *         垂直微信小程序开发交流社区\r\n *\r\n * github地址: https://github.com/icindy/wxParse\r\n *\r\n * for: 微信小程序富文本解析\r\n * detail : http://weappdev.com/t/wxparse-alpha0-1-html-markdown/184\r\n */\r\n/**\r\n * 请在全局下引入该文件，@import '/static/wxParse.css';\r\n */\n.wxParse {\r\n\t-webkit-user-select:none;\r\n\t        user-select:none;\r\n\twidth: 100%;\r\n\tfont-family: Helvetica, \"PingFangSC\", 'Microsoft Yahei', '微软雅黑', Arial, sans-serif;\r\n\tcolor: #333;\r\n\tline-height: 1.5;\r\n\tfont-size: 1em;\r\n\ttext-align:justify;/* //左右两端对齐 */\n}\n.wxParse uni-view,.wxParse uni-view{\r\n\tword-break: break-word;\n}\n.wxParse .p {\r\n\t/* padding-bottom: 0.5em; */\r\n\tclear: both;\r\n\t/* letter-spacing: 0;//字间距 */\n}\n.wxParse .inline {\r\n  display: inline;\r\n  margin: 0;\r\n  padding: 0;\n}\n.wxParse .div {\r\n  margin: 0;\r\n  padding: 0;\r\n  display: block;\n}\n.wxParse .h1{\r\n  font-size: 2em;\r\n  line-height: 1.2em;\r\n  margin: 0.67em 0;\n}\n.wxParse .h2{\r\n  font-size: 1.5em;\r\n  margin: 0.83em 0;\n}\n.wxParse .h3{\r\n  font-size: 1.17em;\r\n  margin: 1em 0;\n}\n.wxParse .h4{\r\n  margin: 1.33em 0;\n}\n.wxParse .h5{\r\n  font-size: 0.83em;\r\n  margin: 1.67em 0;\n}\n.wxParse .h6{\r\n  font-size: 0.83em;\r\n  margin: 1.67em 0;\n}\n.wxParse .h1,\r\n.wxParse .h2,\r\n.wxParse .h3,\r\n.wxParse .h4,\r\n.wxParse .h5,\r\n.wxParse .h6,\r\n.wxParse .b,\r\n.wxParse .strong{\r\n  font-weight: bolder;\n}\n.wxParse .i,\r\n.wxParse .cite,\r\n.wxParse .em,\r\n.wxParse .var,\r\n.wxParse .address {\r\n  font-style: italic;\n}\n.wxParse .spaceshow{\r\n\t  white-space: pre;\n}\n.wxParse .pre,\r\n.wxParse .tt,\r\n.wxParse .code,\r\n.wxParse .kbd,\r\n.wxParse .samp {\r\n  font-family: monospace;\n}\n.wxParse .pre {\r\n  overflow: auto;\r\n  background: #f5f5f5;\r\n  padding: 16upx;\r\n  white-space: pre;\r\n  margin: 1em 0upx;\r\n  font-size: 24upx;\n}\n.wxParse .code {\r\n\toverflow: auto;\r\n\tpadding: 16upx;\r\n\twhite-space: pre;\r\n\tmargin: 1em 0upx;\r\n\tbackground: #f5f5f5;\r\n\tfont-size: 24upx;\n}\n.wxParse .big {\r\n  font-size: 1.17em;\n}\n.wxParse .small,\r\n.wxParse .sub,\r\n.wxParse .sup {\r\n  font-size: 0.83em;\n}\n.wxParse .sub {\r\n  vertical-align: sub;\n}\n.wxParse .sup {\r\n  vertical-align: super;\n}\n.wxParse .s,\r\n.wxParse .strike,\r\n.wxParse .del {\r\n  text-decoration: line-through;\n}\n.wxParse .strong,\r\n.wxParse .text,\r\n.wxParse .span,\r\n.wxParse .s {\r\n  display: inline;\n}\n.wxParse .a {\r\n  color: deepskyblue;\n}\n.wxParse .video {\r\n  text-align: center;\r\n  margin: 22upx 0;\n}\n.wxParse .video-video {\r\n  width: 100%;\n}\n.wxParse .uni-image{\r\n\tmax-width: 100%;\n}\n.wxParse .img {\r\n  /* display: block; */\r\n\tdisplay: inline-block;\r\n  max-width: 100%;\r\n  margin-bottom: 0em;/* //与p标签底部padding同时修改 */\r\n  overflow: hidden;\r\n\tvertical-align: middle;\n}\n.wxParse .blockquote {\r\n  margin: 10upx 0;\r\n  padding: 22upx 0 22upx 22upx;\r\n  font-family: Courier, Calibri, \"宋体\";\r\n  background: #f5f5f5;\r\n  border-left: 6upx solid #dbdbdb;\n}\n.wxParse .blockquote .p {\r\n  margin: 0;\n}\n.wxParse .ul, .wxParse .ol {\r\n  display: block;\r\n  margin: 1em 0;\r\n  padding-left: 2em;\n}\n.wxParse .ol {\r\n  list-style-type: disc;\n}\n.wxParse .ol {\r\n  list-style-type: decimal;\n}\n.wxParse .ol>weixin-parse-template,.wxParse .ul>weixin-parse-template {\r\n  display: list-item;\r\n  align-items: baseline;\r\n  text-align: match-parent;\n}\n.wxParse .ol>.li,.wxParse .ul>.li {\r\n  display: list-item;\r\n  align-items: baseline;\r\n  text-align: match-parent;\n}\n.wxParse .ul .ul, .wxParse .ol .ul {\r\n  list-style-type: circle;\n}\n.wxParse .ol .ol .ul, .wxParse .ol .ul .ul, .wxParse .ul .ol .ul, .wxParse .ul .ul .ul {\r\n    list-style-type: square;\n}\n.wxParse .u {\r\n  text-decoration: underline;\n}\n.wxParse .hide {\r\n  display: none;\n}\n.wxParse .del {\r\n  display: inline;\n}\n.wxParse .figure {\r\n  overflow: hidden;\n}\n.wxParse .tablebox{\r\n\toverflow: auto;\r\n\tbackground-color: #f5f5f5;\r\n\tbackground: #f5f5f5;\r\n\tfont-size: 13px;\r\n\tpadding: 8px;\n}\n.wxParse .table .table,.wxParse .table{\r\n\tborder-collapse:collapse;\r\n\tbox-sizing: border-box;\r\n\t/* 内边框 */\r\n\t/* width: 100%; */\r\n\toverflow: auto;\r\n\twhite-space: pre;\n}\n.wxParse .tbody{\r\n\tborder-collapse:collapse;\r\n\tbox-sizing: border-box;\r\n\t/* 内边框 */\r\n\tborder: 1px solid #dadada;\n}\n.wxParse .table  .thead, .wxParse  .table .tfoot, .wxParse  .table .th{\r\n\tborder-collapse:collapse;\r\n\tbox-sizing: border-box;\r\n\tbackground: #ececec;\r\n\tfont-weight: 40;\n}\n.wxParse  .table .tr {\r\n\tborder-collapse:collapse;\r\n\tbox-sizing: border-box;\r\n\t/* border: 2px solid #F0AD4E; */\r\n\toverflow:auto;\n}\n.wxParse  .table .th,\r\n.wxParse  .table .td{\r\n\tborder-collapse:collapse;\r\n\tbox-sizing: border-box;\r\n\tborder: 2upx solid #dadada;\r\n\toverflow:auto;\n}\n.wxParse .audio, .wxParse .uni-audio-default{\r\n\tdisplay: block;\n}\r\n", ""]);
// Exports
module.exports = exports;


/***/ }),

/***/ 8215:
/*!****************************************************************!*\
  !*** D:/uniappProduct/saas_shop/iconfont.woff?t=1616549770830 ***!
  \****************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/iconfont.cff85c56.woff";

/***/ }),

/***/ 8216:
/*!***************************************************************!*\
  !*** D:/uniappProduct/saas_shop/iconfont.ttf?t=1616549770830 ***!
  \***************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__.p + "assets/iconfont.8b13e969.ttf";

/***/ })

/******/ });