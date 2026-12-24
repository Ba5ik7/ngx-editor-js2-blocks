/******/ var __webpack_modules__ = ({

/***/ 9347
/*!***********************!*\
  !*** container entry ***!
  \***********************/
(__unused_webpack_module, exports, __webpack_require__) {

var moduleMap = {
	"./Component": () => {
		return __webpack_require__.e(4699).then(() => (() => ((__webpack_require__(/*! ./projects/demo/src/app/app.component.ts */ 14699)))));
	}
};
var get = (module, getScope) => {
	__webpack_require__.R = getScope;
	getScope = (
		__webpack_require__.o(moduleMap, module)
			? moduleMap[module]()
			: Promise.resolve().then(() => {
				throw new Error('Module "' + module + '" does not exist in container.');
			})
	);
	__webpack_require__.R = undefined;
	return getScope;
};
var init = (shareScope, initScope) => {
	if (!__webpack_require__.S) return;
	var name = "default"
	var oldScope = __webpack_require__.S[name];
	if(oldScope && oldScope !== shareScope) throw new Error("Container initialization failed as it has already been initialized with a different share scope");
	__webpack_require__.S[name] = shareScope;
	return __webpack_require__.I(name, initScope);
};

// This exports getters to disallow modifications
__webpack_require__.d(exports, {
	get: () => (get),
	init: () => (init)
});

/***/ }

/******/ });
/************************************************************************/
/******/ // The module cache
/******/ var __webpack_module_cache__ = {};
/******/ 
/******/ // The require function
/******/ function __webpack_require__(moduleId) {
/******/ 	// Check if module is in cache
/******/ 	var cachedModule = __webpack_module_cache__[moduleId];
/******/ 	if (cachedModule !== undefined) {
/******/ 		return cachedModule.exports;
/******/ 	}
/******/ 	// Check if module exists (development only)
/******/ 	if (__webpack_modules__[moduleId] === undefined) {
/******/ 		var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 		e.code = 'MODULE_NOT_FOUND';
/******/ 		throw e;
/******/ 	}
/******/ 	// Create a new module (and put it into the cache)
/******/ 	var module = __webpack_module_cache__[moduleId] = {
/******/ 		// no module.id needed
/******/ 		// no module.loaded needed
/******/ 		exports: {}
/******/ 	};
/******/ 
/******/ 	// Execute the module function
/******/ 	__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 
/******/ 	// Return the exports of the module
/******/ 	return module.exports;
/******/ }
/******/ 
/******/ // expose the modules object (__webpack_modules__)
/******/ __webpack_require__.m = __webpack_modules__;
/******/ 
/******/ // expose the module cache
/******/ __webpack_require__.c = __webpack_module_cache__;
/******/ 
/************************************************************************/
/******/ /* webpack/runtime/define property getters */
/******/ (() => {
/******/ 	// define getter functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ })();
/******/ 
/******/ /* webpack/runtime/ensure chunk */
/******/ (() => {
/******/ 	__webpack_require__.f = {};
/******/ 	// This file contains only the entry chunk.
/******/ 	// The chunk loading function for additional chunks
/******/ 	__webpack_require__.e = (chunkId) => {
/******/ 		return Promise.all(Object.keys(__webpack_require__.f).reduce((promises, key) => {
/******/ 			__webpack_require__.f[key](chunkId, promises);
/******/ 			return promises;
/******/ 		}, []));
/******/ 	};
/******/ })();
/******/ 
/******/ /* webpack/runtime/get javascript chunk filename */
/******/ (() => {
/******/ 	// This function allow to reference async chunks
/******/ 	__webpack_require__.u = (chunkId) => {
/******/ 		// return url for filenames based on template
/******/ 		return "" + chunkId + ".js";
/******/ 	};
/******/ })();
/******/ 
/******/ /* webpack/runtime/get mini-css chunk filename */
/******/ (() => {
/******/ 	// This function allow to reference async chunks
/******/ 	__webpack_require__.miniCssF = (chunkId) => {
/******/ 		// return url for filenames based on template
/******/ 		return undefined;
/******/ 	};
/******/ })();
/******/ 
/******/ /* webpack/runtime/hasOwnProperty shorthand */
/******/ (() => {
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ })();
/******/ 
/******/ /* webpack/runtime/load script */
/******/ (() => {
/******/ 	var inProgress = {};
/******/ 	var dataWebpackPrefix = "demo:";
/******/ 	// loadScript function to load a script via script tag
/******/ 	__webpack_require__.l = (url, done, key, chunkId) => {
/******/ 		if(inProgress[url]) { inProgress[url].push(done); return; }
/******/ 		var script, needAttach;
/******/ 		if(key !== undefined) {
/******/ 			var scripts = document.getElementsByTagName("script");
/******/ 			for(var i = 0; i < scripts.length; i++) {
/******/ 				var s = scripts[i];
/******/ 				if(s.getAttribute("src") == url || s.getAttribute("data-webpack") == dataWebpackPrefix + key) { script = s; break; }
/******/ 			}
/******/ 		}
/******/ 		if(!script) {
/******/ 			needAttach = true;
/******/ 			script = document.createElement('script');
/******/ 			script.type = "module";
/******/ 			script.charset = 'utf-8';
/******/ 			if (__webpack_require__.nc) {
/******/ 				script.setAttribute("nonce", __webpack_require__.nc);
/******/ 			}
/******/ 			script.setAttribute("data-webpack", dataWebpackPrefix + key);
/******/ 	
/******/ 			script.src = __webpack_require__.tu(url);
/******/ 		}
/******/ 		inProgress[url] = [done];
/******/ 		var onScriptComplete = (prev, event) => {
/******/ 			// avoid mem leaks in IE.
/******/ 			script.onerror = script.onload = null;
/******/ 			clearTimeout(timeout);
/******/ 			var doneFns = inProgress[url];
/******/ 			delete inProgress[url];
/******/ 			script.parentNode && script.parentNode.removeChild(script);
/******/ 			doneFns && doneFns.forEach((fn) => (fn(event)));
/******/ 			if(prev) return prev(event);
/******/ 		}
/******/ 		var timeout = setTimeout(onScriptComplete.bind(null, undefined, { type: 'timeout', target: script }), 120000);
/******/ 		script.onerror = onScriptComplete.bind(null, script.onerror);
/******/ 		script.onload = onScriptComplete.bind(null, script.onload);
/******/ 		needAttach && document.head.appendChild(script);
/******/ 	};
/******/ })();
/******/ 
/******/ /* webpack/runtime/make namespace object */
/******/ (() => {
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/ })();
/******/ 
/******/ /* webpack/runtime/sharing */
/******/ (() => {
/******/ 	__webpack_require__.S = {};
/******/ 	var initPromises = {};
/******/ 	var initTokens = {};
/******/ 	__webpack_require__.I = (name, initScope) => {
/******/ 		if(!initScope) initScope = [];
/******/ 		// handling circular init calls
/******/ 		var initToken = initTokens[name];
/******/ 		if(!initToken) initToken = initTokens[name] = {};
/******/ 		if(initScope.indexOf(initToken) >= 0) return;
/******/ 		initScope.push(initToken);
/******/ 		// only runs once
/******/ 		if(initPromises[name]) return initPromises[name];
/******/ 		// creates a new share scope if needed
/******/ 		if(!__webpack_require__.o(__webpack_require__.S, name)) __webpack_require__.S[name] = {};
/******/ 		// runs all init snippets from all modules reachable
/******/ 		var scope = __webpack_require__.S[name];
/******/ 		var warn = (msg) => {
/******/ 			if (typeof console !== "undefined" && console.warn) console.warn(msg);
/******/ 		};
/******/ 		var uniqueName = "demo";
/******/ 		var register = (name, version, factory, eager) => {
/******/ 			var versions = scope[name] = scope[name] || {};
/******/ 			var activeVersion = versions[version];
/******/ 			if(!activeVersion || (!activeVersion.loaded && (!eager != !activeVersion.eager ? eager : uniqueName > activeVersion.from))) versions[version] = { get: factory, from: uniqueName, eager: !!eager };
/******/ 		};
/******/ 		var initExternal = (id) => {
/******/ 			var handleError = (err) => (warn("Initialization of sharing external failed: " + err));
/******/ 			try {
/******/ 				var module = __webpack_require__(id);
/******/ 				if(!module) return;
/******/ 				var initFn = (module) => (module && module.init && module.init(__webpack_require__.S[name], initScope))
/******/ 				if(module.then) return promises.push(module.then(initFn, handleError));
/******/ 				var initResult = initFn(module);
/******/ 				if(initResult && initResult.then) return promises.push(initResult['catch'](handleError));
/******/ 			} catch(err) { handleError(err); }
/******/ 		}
/******/ 		var promises = [];
/******/ 		switch(name) {
/******/ 			case "default": {
/******/ 				register("@angular/animations/browser", "21.1.0", () => (__webpack_require__.e(655).then(() => (() => (__webpack_require__(/*! ./node_modules/@angular/animations/fesm2022/browser.mjs */ 10655))))));
/******/ 				register("@angular/cdk/a11y", "21.1.0", () => (__webpack_require__.e(2102).then(() => (() => (__webpack_require__(/*! ./node_modules/@angular/cdk/fesm2022/a11y.mjs */ 72102))))));
/******/ 				register("@angular/cdk/bidi", "21.1.0", () => (__webpack_require__.e(3680).then(() => (() => (__webpack_require__(/*! ./node_modules/@angular/cdk/fesm2022/bidi.mjs */ 63680))))));
/******/ 				register("@angular/cdk/drag-drop", "21.1.0", () => (__webpack_require__.e(854).then(() => (() => (__webpack_require__(/*! ./node_modules/@angular/cdk/fesm2022/drag-drop.mjs */ 50854))))));
/******/ 				register("@angular/cdk/overlay", "21.1.0", () => (__webpack_require__.e(1570).then(() => (() => (__webpack_require__(/*! ./node_modules/@angular/cdk/fesm2022/overlay.mjs */ 81570))))));
/******/ 				register("@angular/cdk/portal", "21.1.0", () => (__webpack_require__.e(6787).then(() => (() => (__webpack_require__(/*! ./node_modules/@angular/cdk/fesm2022/portal.mjs */ 9168))))));
/******/ 				register("@angular/cdk/private", "21.1.0", () => (__webpack_require__.e(9227).then(() => (() => (__webpack_require__(/*! ./node_modules/@angular/cdk/fesm2022/private.mjs */ 9227))))));
/******/ 				register("@angular/common/http", "21.1.0", () => (__webpack_require__.e(6443).then(() => (() => (__webpack_require__(/*! ./node_modules/@angular/common/fesm2022/http.mjs */ 46443))))));
/******/ 				register("@angular/common", "21.1.0", () => (__webpack_require__.e(316).then(() => (() => (__webpack_require__(/*! ./node_modules/@angular/common/fesm2022/common.mjs */ 60316))))));
/******/ 				register("@angular/core/primitives/di", "21.1.0", () => (__webpack_require__.e(894).then(() => (() => (__webpack_require__(/*! ./node_modules/@angular/core/fesm2022/primitives-di.mjs */ 8513))))));
/******/ 				register("@angular/core/primitives/signals", "21.1.0", () => (__webpack_require__.e(6699).then(() => (() => (__webpack_require__(/*! ./node_modules/@angular/core/fesm2022/primitives-signals.mjs */ 36699))))));
/******/ 				register("@angular/core/rxjs-interop", "21.1.0", () => (__webpack_require__.e(9074).then(() => (() => (__webpack_require__(/*! ./node_modules/@angular/core/fesm2022/rxjs-interop.mjs */ 49074))))));
/******/ 				register("@angular/core", "21.1.0", () => (__webpack_require__.e(7580).then(() => (() => (__webpack_require__(/*! ./node_modules/@angular/core/fesm2022/core.mjs */ 37580))))));
/******/ 				register("@angular/forms", "21.1.0", () => (__webpack_require__.e(4456).then(() => (() => (__webpack_require__(/*! ./node_modules/@angular/forms/fesm2022/forms.mjs */ 34456))))));
/******/ 				register("@angular/material/icon", "21.1.0", () => (__webpack_require__.e(3840).then(() => (() => (__webpack_require__(/*! ./node_modules/@angular/material/fesm2022/icon.mjs */ 93840))))));
/******/ 				register("@angular/platform-browser/animations/async", "21.1.0", () => (__webpack_require__.e(9192).then(() => (() => (__webpack_require__(/*! ./node_modules/@angular/platform-browser/fesm2022/animations-async.mjs */ 39192))))));
/******/ 				register("@angular/platform-browser", "21.1.0", () => (__webpack_require__.e(436).then(() => (() => (__webpack_require__(/*! ./node_modules/@angular/platform-browser/fesm2022/platform-browser.mjs */ 80436))))));
/******/ 				register("mermaid", "11.7.0", () => (__webpack_require__.e(3939).then(() => (() => (__webpack_require__(/*! ./node_modules/mermaid/dist/mermaid.core.mjs */ 3939))))));
/******/ 				register("ngx-editor-js2-blockquotes", "21.1.0", () => (__webpack_require__.e(4620).then(() => (() => (__webpack_require__(/*! ./dist/ngx-editor-js2-blockquotes/fesm2022/tmdjr-ngx-editor-js2-blockquotes.mjs */ 52239))))));
/******/ 				register("ngx-editor-js2-codemirror", "21.1.0", () => (__webpack_require__.e(1686).then(() => (() => (__webpack_require__(/*! ./dist/ngx-editor-js2-codemirror/fesm2022/tmdjr-ngx-editor-js2-codemirror.mjs */ 59305))))));
/******/ 				register("ngx-editor-js2-image", "21.1.0", () => (__webpack_require__.e(268).then(() => (() => (__webpack_require__(/*! ./dist/ngx-editor-js2-image/fesm2022/tmdjr-ngx-editor-js2-image.mjs */ 57887))))));
/******/ 				register("ngx-editor-js2-mermaidjs", "21.1.0", () => (__webpack_require__.e(2440).then(() => (() => (__webpack_require__(/*! ./dist/ngx-editor-js2-mermaidjs/fesm2022/tmdjr-ngx-editor-js2-mermaidjs.mjs */ 10059))))));
/******/ 				register("ngx-editor-js2-mfe-loader", "21.1.0", () => (__webpack_require__.e(58).then(() => (() => (__webpack_require__(/*! ./dist/ngx-editor-js2-mfe-loader/fesm2022/tmdjr-ngx-editor-js2-mfe-loader.mjs */ 87677))))));
/******/ 				register("ngx-editor-js2-panel", "21.1.0", () => (__webpack_require__.e(7128).then(() => (() => (__webpack_require__(/*! ./dist/ngx-editor-js2-panel/fesm2022/tmdjr-ngx-editor-js2-panel.mjs */ 44747))))));
/******/ 				register("ngx-editor-js2-pop-quiz", "21.1.0", () => (__webpack_require__.e(4396).then(() => (() => (__webpack_require__(/*! ./dist/ngx-editor-js2-pop-quiz/fesm2022/tmdjr-ngx-editor-js2-pop-quiz.mjs */ 2015))))));
/******/ 				register("rxjs/operators", "7.8.0", () => (__webpack_require__.e(8219).then(() => (() => (__webpack_require__(/*! ./node_modules/rxjs/dist/esm/operators/index.js */ 98219))))));
/******/ 				register("rxjs", "7.8.0", () => (__webpack_require__.e(845).then(() => (() => (__webpack_require__(/*! ./node_modules/rxjs/dist/esm/index.js */ 80845))))));
/******/ 			}
/******/ 			break;
/******/ 		}
/******/ 		if(!promises.length) return initPromises[name] = 1;
/******/ 		return initPromises[name] = Promise.all(promises).then(() => (initPromises[name] = 1));
/******/ 	};
/******/ })();
/******/ 
/******/ /* webpack/runtime/trusted types policy */
/******/ (() => {
/******/ 	var policy;
/******/ 	__webpack_require__.tt = () => {
/******/ 		// Create Trusted Type policy if Trusted Types are available and the policy doesn't exist yet.
/******/ 		if (policy === undefined) {
/******/ 			policy = {
/******/ 				createScriptURL: (url) => (url)
/******/ 			};
/******/ 			if (typeof trustedTypes !== "undefined" && trustedTypes.createPolicy) {
/******/ 				policy = trustedTypes.createPolicy("angular#bundler", policy);
/******/ 			}
/******/ 		}
/******/ 		return policy;
/******/ 	};
/******/ })();
/******/ 
/******/ /* webpack/runtime/trusted types script url */
/******/ (() => {
/******/ 	__webpack_require__.tu = (url) => (__webpack_require__.tt().createScriptURL(url));
/******/ })();
/******/ 
/******/ /* webpack/runtime/publicPath */
/******/ (() => {
/******/ 	var scriptUrl;
/******/ 	if (typeof import.meta.url === "string") scriptUrl = import.meta.url
/******/ 	// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 	// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 	if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 	scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 	__webpack_require__.p = scriptUrl;
/******/ })();
/******/ 
/******/ /* webpack/runtime/consumes */
/******/ (() => {
/******/ 	var parseVersion = (str) => {
/******/ 		// see webpack/lib/util/semver.js for original code
/******/ 		var p=p=>{return p.split(".").map(p=>{return+p==p?+p:p})},n=/^([^-+]+)?(?:-([^+]+))?(?:\+(.+))?$/.exec(str),r=n[1]?p(n[1]):[];return n[2]&&(r.length++,r.push.apply(r,p(n[2]))),n[3]&&(r.push([]),r.push.apply(r,p(n[3]))),r;
/******/ 	}
/******/ 	var versionLt = (a, b) => {
/******/ 		// see webpack/lib/util/semver.js for original code
/******/ 		a=parseVersion(a),b=parseVersion(b);for(var r=0;;){if(r>=a.length)return r<b.length&&"u"!=(typeof b[r])[0];var e=a[r],n=(typeof e)[0];if(r>=b.length)return"u"==n;var t=b[r],f=(typeof t)[0];if(n!=f)return"o"==n&&"n"==f||("s"==f||"u"==n);if("o"!=n&&"u"!=n&&e!=t)return e<t;r++}
/******/ 	}
/******/ 	var rangeToString = (range) => {
/******/ 		// see webpack/lib/util/semver.js for original code
/******/ 		var r=range[0],n="";if(1===range.length)return"*";if(r+.5){n+=0==r?">=":-1==r?"<":1==r?"^":2==r?"~":r>0?"=":"!=";for(var e=1,a=1;a<range.length;a++){e--,n+="u"==(typeof(t=range[a]))[0]?"-":(e>0?".":"")+(e=2,t)}return n}var g=[];for(a=1;a<range.length;a++){var t=range[a];g.push(0===t?"not("+o()+")":1===t?"("+o()+" || "+o()+")":2===t?g.pop()+" "+g.pop():rangeToString(t))}return o();function o(){return g.pop().replace(/^\((.+)\)$/,"$1")}
/******/ 	}
/******/ 	var satisfy = (range, version) => {
/******/ 		// see webpack/lib/util/semver.js for original code
/******/ 		if(0 in range){version=parseVersion(version);var e=range[0],r=e<0;r&&(e=-e-1);for(var n=0,i=1,a=!0;;i++,n++){var f,s,g=i<range.length?(typeof range[i])[0]:"";if(n>=version.length||"o"==(s=(typeof(f=version[n]))[0]))return!a||("u"==g?i>e&&!r:""==g!=r);if("u"==s){if(!a||"u"!=g)return!1}else if(a)if(g==s)if(i<=e){if(f!=range[i])return!1}else{if(r?f>range[i]:f<range[i])return!1;f!=range[i]&&(a=!1)}else if("s"!=g&&"n"!=g){if(r||i<=e)return!1;a=!1,i--}else{if(i<=e||s<g!=r)return!1;a=!1}else"s"!=g&&"n"!=g&&(a=!1,i--)}}var t=[],o=t.pop.bind(t);for(n=1;n<range.length;n++){var u=range[n];t.push(1==u?o()|o():2==u?o()&o():u?satisfy(u,version):!o())}return!!o();
/******/ 	}
/******/ 	var exists = (scope, key) => {
/******/ 		return scope && __webpack_require__.o(scope, key);
/******/ 	}
/******/ 	var get = (entry) => {
/******/ 		entry.loaded = 1;
/******/ 		return entry.get()
/******/ 	};
/******/ 	var eagerOnly = (versions) => {
/******/ 		return Object.keys(versions).reduce((filtered, version) => {
/******/ 				if (versions[version].eager) {
/******/ 					filtered[version] = versions[version];
/******/ 				}
/******/ 				return filtered;
/******/ 		}, {});
/******/ 	};
/******/ 	var findLatestVersion = (scope, key, eager) => {
/******/ 		var versions = eager ? eagerOnly(scope[key]) : scope[key];
/******/ 		var key = Object.keys(versions).reduce((a, b) => {
/******/ 			return !a || versionLt(a, b) ? b : a;
/******/ 		}, 0);
/******/ 		return key && versions[key];
/******/ 	};
/******/ 	var findSatisfyingVersion = (scope, key, requiredVersion, eager) => {
/******/ 		var versions = eager ? eagerOnly(scope[key]) : scope[key];
/******/ 		var key = Object.keys(versions).reduce((a, b) => {
/******/ 			if (!satisfy(requiredVersion, b)) return a;
/******/ 			return !a || versionLt(a, b) ? b : a;
/******/ 		}, 0);
/******/ 		return key && versions[key]
/******/ 	};
/******/ 	var findSingletonVersionKey = (scope, key, eager) => {
/******/ 		var versions = eager ? eagerOnly(scope[key]) : scope[key];
/******/ 		return Object.keys(versions).reduce((a, b) => {
/******/ 			return !a || (!versions[a].loaded && versionLt(a, b)) ? b : a;
/******/ 		}, 0);
/******/ 	};
/******/ 	var getInvalidSingletonVersionMessage = (scope, key, version, requiredVersion) => {
/******/ 		return "Unsatisfied version " + version + " from " + (version && scope[key][version].from) + " of shared singleton module " + key + " (required " + rangeToString(requiredVersion) + ")"
/******/ 	};
/******/ 	var getInvalidVersionMessage = (scope, scopeName, key, requiredVersion, eager) => {
/******/ 		var versions = scope[key];
/******/ 		return "No satisfying version (" + rangeToString(requiredVersion) + ")" + (eager ? " for eager consumption" : "") + " of shared module " + key + " found in shared scope " + scopeName + ".\n" +
/******/ 			"Available versions: " + Object.keys(versions).map((key) => {
/******/ 			return key + " from " + versions[key].from;
/******/ 		}).join(", ");
/******/ 	};
/******/ 	var fail = (msg) => {
/******/ 		throw new Error(msg);
/******/ 	}
/******/ 	var failAsNotExist = (scopeName, key) => {
/******/ 		return fail("Shared module " + key + " doesn't exist in shared scope " + scopeName);
/******/ 	}
/******/ 	var warn = /*#__PURE__*/ (msg) => {
/******/ 		if (typeof console !== "undefined" && console.warn) console.warn(msg);
/******/ 	};
/******/ 	var init = (fn) => (function(scopeName, key, eager, c, d) {
/******/ 		var promise = __webpack_require__.I(scopeName);
/******/ 		if (promise && promise.then && !eager) {
/******/ 			return promise.then(fn.bind(fn, scopeName, __webpack_require__.S[scopeName], key, false, c, d));
/******/ 		}
/******/ 		return fn(scopeName, __webpack_require__.S[scopeName], key, eager, c, d);
/******/ 	});
/******/ 	
/******/ 	var useFallback = (scopeName, key, fallback) => {
/******/ 		return fallback ? fallback() : failAsNotExist(scopeName, key);
/******/ 	}
/******/ 	var load = /*#__PURE__*/ init((scopeName, scope, key, eager, fallback) => {
/******/ 		if (!exists(scope, key)) return useFallback(scopeName, key, fallback);
/******/ 		return get(findLatestVersion(scope, key, eager));
/******/ 	});
/******/ 	var loadVersion = /*#__PURE__*/ init((scopeName, scope, key, eager, requiredVersion, fallback) => {
/******/ 		if (!exists(scope, key)) return useFallback(scopeName, key, fallback);
/******/ 		var satisfyingVersion = findSatisfyingVersion(scope, key, requiredVersion, eager);
/******/ 		if (satisfyingVersion) return get(satisfyingVersion);
/******/ 		warn(getInvalidVersionMessage(scope, scopeName, key, requiredVersion, eager))
/******/ 		return get(findLatestVersion(scope, key, eager));
/******/ 	});
/******/ 	var loadStrictVersion = /*#__PURE__*/ init((scopeName, scope, key, eager, requiredVersion, fallback) => {
/******/ 		if (!exists(scope, key)) return useFallback(scopeName, key, fallback);
/******/ 		var satisfyingVersion = findSatisfyingVersion(scope, key, requiredVersion, eager);
/******/ 		if (satisfyingVersion) return get(satisfyingVersion);
/******/ 		if (fallback) return fallback();
/******/ 		fail(getInvalidVersionMessage(scope, scopeName, key, requiredVersion, eager));
/******/ 	});
/******/ 	var loadSingleton = /*#__PURE__*/ init((scopeName, scope, key, eager, fallback) => {
/******/ 		if (!exists(scope, key)) return useFallback(scopeName, key, fallback);
/******/ 		var version = findSingletonVersionKey(scope, key, eager);
/******/ 		return get(scope[key][version]);
/******/ 	});
/******/ 	var loadSingletonVersion = /*#__PURE__*/ init((scopeName, scope, key, eager, requiredVersion, fallback) => {
/******/ 		if (!exists(scope, key)) return useFallback(scopeName, key, fallback);
/******/ 		var version = findSingletonVersionKey(scope, key, eager);
/******/ 		if (!satisfy(requiredVersion, version)) {
/******/ 			warn(getInvalidSingletonVersionMessage(scope, key, version, requiredVersion));
/******/ 		}
/******/ 		return get(scope[key][version]);
/******/ 	});
/******/ 	var loadStrictSingletonVersion = /*#__PURE__*/ init((scopeName, scope, key, eager, requiredVersion, fallback) => {
/******/ 		if (!exists(scope, key)) return useFallback(scopeName, key, fallback);
/******/ 		var version = findSingletonVersionKey(scope, key, eager);
/******/ 		if (!satisfy(requiredVersion, version)) {
/******/ 			fail(getInvalidSingletonVersionMessage(scope, key, version, requiredVersion));
/******/ 		}
/******/ 		return get(scope[key][version]);
/******/ 	});
/******/ 	var installedModules = {};
/******/ 	var moduleToHandlerMapping = {
/******/ 		51356: () => (loadStrictSingletonVersion("default", "@angular/core", false, [1,21,1,0], () => (__webpack_require__.e(7580).then(() => (() => (__webpack_require__(/*! @angular/core */ 37580))))))),
/******/ 		2649: () => (loadStrictSingletonVersion("default", "@angular/platform-browser", false, [1,21,1,0], () => (__webpack_require__.e(8055).then(() => (() => (__webpack_require__(/*! @angular/platform-browser */ 80436))))))),
/******/ 		14332: () => (loadStrictSingletonVersion("default", "@angular/forms", false, [1,21,1,0], () => (__webpack_require__.e(2075).then(() => (() => (__webpack_require__(/*! @angular/forms */ 34456))))))),
/******/ 		51404: () => (loadStrictSingletonVersion("default", "@angular/core/rxjs-interop", false, [1,21,1,0], () => (__webpack_require__.e(6693).then(() => (() => (__webpack_require__(/*! @angular/core/rxjs-interop */ 49074))))))),
/******/ 		44866: () => (loadStrictSingletonVersion("default", "rxjs", false, [2,7,8,0], () => (__webpack_require__.e(845).then(() => (() => (__webpack_require__(/*! rxjs */ 80845))))))),
/******/ 		81836: () => (loadStrictSingletonVersion("default", "@angular/material/icon", false, [1,21,1,0], () => (__webpack_require__.e(1459).then(() => (() => (__webpack_require__(/*! @angular/material/icon */ 93840))))))),
/******/ 		8778: () => (loadStrictSingletonVersion("default", "@angular/cdk/drag-drop", false, [1,21,1,0], () => (__webpack_require__.e(8473).then(() => (() => (__webpack_require__(/*! @angular/cdk/drag-drop */ 50854))))))),
/******/ 		20026: () => (loadStrictSingletonVersion("default", "@angular/cdk/overlay", false, [1,21,1,0], () => (__webpack_require__.e(9189).then(() => (() => (__webpack_require__(/*! @angular/cdk/overlay */ 81570))))))),
/******/ 		45562: () => (loadStrictSingletonVersion("default", "@angular/cdk/a11y", false, [1,21,1,0], () => (__webpack_require__.e(9721).then(() => (() => (__webpack_require__(/*! @angular/cdk/a11y */ 72102))))))),
/******/ 		11674: () => (loadStrictSingletonVersion("default", "@angular/common", false, [1,21,1,0], () => (__webpack_require__.e(7935).then(() => (() => (__webpack_require__(/*! @angular/common */ 60316))))))),
/******/ 		5978: () => (loadStrictSingletonVersion("default", "@angular/cdk/portal", false, [1,21,1,0], () => (__webpack_require__.e(9168).then(() => (() => (__webpack_require__(/*! @angular/cdk/portal */ 9168))))))),
/******/ 		34485: () => (load("default", "ngx-editor-js2-blockquotes", false, () => (__webpack_require__.e(2239).then(() => (() => (__webpack_require__(/*! ngx-editor-js2-blockquotes */ 52239))))))),
/******/ 		68691: () => (load("default", "ngx-editor-js2-codemirror", false, () => (__webpack_require__.e(9305).then(() => (() => (__webpack_require__(/*! ngx-editor-js2-codemirror */ 59305))))))),
/******/ 		64980: () => (load("default", "ngx-editor-js2-image", false, () => (__webpack_require__.e(7887).then(() => (() => (__webpack_require__(/*! ngx-editor-js2-image */ 57887))))))),
/******/ 		3381: () => (load("default", "ngx-editor-js2-mermaidjs", false, () => (__webpack_require__.e(59).then(() => (() => (__webpack_require__(/*! ngx-editor-js2-mermaidjs */ 10059))))))),
/******/ 		20175: () => (load("default", "ngx-editor-js2-mfe-loader", false, () => (__webpack_require__.e(7677).then(() => (() => (__webpack_require__(/*! ngx-editor-js2-mfe-loader */ 87677))))))),
/******/ 		29607: () => (load("default", "ngx-editor-js2-panel", false, () => (__webpack_require__.e(4747).then(() => (() => (__webpack_require__(/*! ngx-editor-js2-panel */ 44747))))))),
/******/ 		41380: () => (load("default", "ngx-editor-js2-pop-quiz", false, () => (__webpack_require__.e(2015).then(() => (() => (__webpack_require__(/*! ngx-editor-js2-pop-quiz */ 2015))))))),
/******/ 		32778: () => (loadStrictSingletonVersion("default", "rxjs/operators", false, [2,7,8,0], () => (__webpack_require__.e(8219).then(() => (() => (__webpack_require__(/*! rxjs/operators */ 98219))))))),
/******/ 		20144: () => (loadStrictSingletonVersion("default", "@angular/core/primitives/di", false, [1,21,1,0], () => (__webpack_require__.e(8513).then(() => (() => (__webpack_require__(/*! @angular/core/primitives/di */ 8513))))))),
/******/ 		95094: () => (loadStrictSingletonVersion("default", "@angular/core/primitives/signals", false, [1,21,1,0], () => (__webpack_require__.e(9080).then(() => (() => (__webpack_require__(/*! @angular/core/primitives/signals */ 36699))))))),
/******/ 		13266: () => (loadStrictSingletonVersion("default", "@angular/cdk/bidi", false, [1,21,1,0], () => (__webpack_require__.e(1299).then(() => (() => (__webpack_require__(/*! @angular/cdk/bidi */ 63680))))))),
/******/ 		54380: () => (loadStrictSingletonVersion("default", "@angular/common/http", false, [1,21,1,0], () => (__webpack_require__.e(8824).then(() => (() => (__webpack_require__(/*! @angular/common/http */ 46443))))))),
/******/ 		74418: () => (loadStrictSingletonVersion("default", "@angular/cdk/private", false, [1,21,1,0], () => (__webpack_require__.e(1608).then(() => (() => (__webpack_require__(/*! @angular/cdk/private */ 9227))))))),
/******/ 		95575: () => (loadStrictSingletonVersion("default", "mermaid", false, [1,11,7,0], () => (__webpack_require__.e(6320).then(() => (() => (__webpack_require__(/*! mermaid */ 3939))))))),
/******/ 		42574: () => (loadStrictSingletonVersion("default", "@angular/animations/browser", false, [1,21,1,0], () => (__webpack_require__.e(3036).then(() => (() => (__webpack_require__(/*! @angular/animations/browser */ 10655)))))))
/******/ 	};
/******/ 	// no consumes in initial chunks
/******/ 	var chunkMapping = {
/******/ 		"58": [
/******/ 			2649,
/******/ 			5978,
/******/ 			8778,
/******/ 			11674,
/******/ 			14332,
/******/ 			20026,
/******/ 			44866,
/******/ 			45562,
/******/ 			51356,
/******/ 			51404,
/******/ 			81836
/******/ 		],
/******/ 		"59": [
/******/ 			95575
/******/ 		],
/******/ 		"268": [
/******/ 			2649,
/******/ 			5978,
/******/ 			8778,
/******/ 			11674,
/******/ 			14332,
/******/ 			20026,
/******/ 			44866,
/******/ 			45562,
/******/ 			51356,
/******/ 			51404,
/******/ 			81836
/******/ 		],
/******/ 		"316": [
/******/ 			44866,
/******/ 			51356
/******/ 		],
/******/ 		"436": [
/******/ 			11674,
/******/ 			51356,
/******/ 			54380
/******/ 		],
/******/ 		"655": [
/******/ 			51356
/******/ 		],
/******/ 		"854": [
/******/ 			11674,
/******/ 			32778,
/******/ 			44866,
/******/ 			51356
/******/ 		],
/******/ 		"1459": [
/******/ 			13266,
/******/ 			32778,
/******/ 			54380,
/******/ 			74418
/******/ 		],
/******/ 		"1570": [
/******/ 			11674,
/******/ 			32778,
/******/ 			44866,
/******/ 			51356
/******/ 		],
/******/ 		"1686": [
/******/ 			2649,
/******/ 			5978,
/******/ 			8778,
/******/ 			11674,
/******/ 			14332,
/******/ 			20026,
/******/ 			44866,
/******/ 			45562,
/******/ 			51356,
/******/ 			51404,
/******/ 			81836
/******/ 		],
/******/ 		"2075": [
/******/ 			32778
/******/ 		],
/******/ 		"2102": [
/******/ 			2649,
/******/ 			11674,
/******/ 			32778,
/******/ 			44866,
/******/ 			51356
/******/ 		],
/******/ 		"2440": [
/******/ 			2649,
/******/ 			5978,
/******/ 			8778,
/******/ 			11674,
/******/ 			14332,
/******/ 			20026,
/******/ 			44866,
/******/ 			45562,
/******/ 			51356,
/******/ 			51404,
/******/ 			81836,
/******/ 			95575
/******/ 		],
/******/ 		"2574": [
/******/ 			42574
/******/ 		],
/******/ 		"3680": [
/******/ 			51356
/******/ 		],
/******/ 		"3840": [
/******/ 			2649,
/******/ 			13266,
/******/ 			32778,
/******/ 			44866,
/******/ 			51356,
/******/ 			54380,
/******/ 			74418
/******/ 		],
/******/ 		"4396": [
/******/ 			2649,
/******/ 			5978,
/******/ 			8778,
/******/ 			11674,
/******/ 			14332,
/******/ 			20026,
/******/ 			44866,
/******/ 			45562,
/******/ 			51356,
/******/ 			51404,
/******/ 			81836
/******/ 		],
/******/ 		"4456": [
/******/ 			11674,
/******/ 			32778,
/******/ 			44866,
/******/ 			51356
/******/ 		],
/******/ 		"4620": [
/******/ 			2649,
/******/ 			5978,
/******/ 			8778,
/******/ 			11674,
/******/ 			14332,
/******/ 			20026,
/******/ 			44866,
/******/ 			45562,
/******/ 			51356,
/******/ 			51404,
/******/ 			81836
/******/ 		],
/******/ 		"4699": [
/******/ 			51356,
/******/ 			2649,
/******/ 			14332,
/******/ 			51404,
/******/ 			44866,
/******/ 			81836,
/******/ 			8778,
/******/ 			20026,
/******/ 			45562,
/******/ 			11674,
/******/ 			5978,
/******/ 			34485,
/******/ 			68691,
/******/ 			64980,
/******/ 			3381,
/******/ 			20175,
/******/ 			29607,
/******/ 			41380
/******/ 		],
/******/ 		"6443": [
/******/ 			32778,
/******/ 			44866,
/******/ 			51356
/******/ 		],
/******/ 		"6693": [
/******/ 			20144,
/******/ 			32778,
/******/ 			95094
/******/ 		],
/******/ 		"6787": [
/******/ 			51356
/******/ 		],
/******/ 		"7128": [
/******/ 			2649,
/******/ 			5978,
/******/ 			8778,
/******/ 			11674,
/******/ 			14332,
/******/ 			20026,
/******/ 			44866,
/******/ 			45562,
/******/ 			51356,
/******/ 			51404,
/******/ 			81836
/******/ 		],
/******/ 		"7580": [
/******/ 			20144,
/******/ 			32778,
/******/ 			44866,
/******/ 			95094
/******/ 		],
/******/ 		"7935": [
/******/ 			44866
/******/ 		],
/******/ 		"8055": [
/******/ 			11674,
/******/ 			54380
/******/ 		],
/******/ 		"8473": [
/******/ 			32778
/******/ 		],
/******/ 		"8824": [
/******/ 			32778,
/******/ 			44866
/******/ 		],
/******/ 		"9074": [
/******/ 			20144,
/******/ 			32778,
/******/ 			44866,
/******/ 			95094
/******/ 		],
/******/ 		"9189": [
/******/ 			32778
/******/ 		],
/******/ 		"9192": [
/******/ 			11674,
/******/ 			51356
/******/ 		],
/******/ 		"9227": [
/******/ 			51356
/******/ 		],
/******/ 		"9721": [
/******/ 			32778
/******/ 		]
/******/ 	};
/******/ 	var startedInstallModules = {};
/******/ 	__webpack_require__.f.consumes = (chunkId, promises) => {
/******/ 		if(__webpack_require__.o(chunkMapping, chunkId)) {
/******/ 			chunkMapping[chunkId].forEach((id) => {
/******/ 				if(__webpack_require__.o(installedModules, id)) return promises.push(installedModules[id]);
/******/ 				if(!startedInstallModules[id]) {
/******/ 				var onFactory = (factory) => {
/******/ 					installedModules[id] = 0;
/******/ 					__webpack_require__.m[id] = (module) => {
/******/ 						delete __webpack_require__.c[id];
/******/ 						module.exports = factory();
/******/ 					}
/******/ 				};
/******/ 				startedInstallModules[id] = true;
/******/ 				var onError = (error) => {
/******/ 					delete installedModules[id];
/******/ 					__webpack_require__.m[id] = (module) => {
/******/ 						delete __webpack_require__.c[id];
/******/ 						throw error;
/******/ 					}
/******/ 				};
/******/ 				try {
/******/ 					var promise = moduleToHandlerMapping[id]();
/******/ 					if(promise.then) {
/******/ 						promises.push(installedModules[id] = promise.then(onFactory)['catch'](onError));
/******/ 					} else onFactory(promise);
/******/ 				} catch(e) { onError(e); }
/******/ 				}
/******/ 			});
/******/ 		}
/******/ 	}
/******/ })();
/******/ 
/******/ /* webpack/runtime/jsonp chunk loading */
/******/ (() => {
/******/ 	// no baseURI
/******/ 	
/******/ 	// object to store loaded and loading chunks
/******/ 	// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 	// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 	var installedChunks = {
/******/ 		2594: 0
/******/ 	};
/******/ 	
/******/ 	__webpack_require__.f.j = (chunkId, promises) => {
/******/ 			// JSONP chunk loading for javascript
/******/ 			var installedChunkData = __webpack_require__.o(installedChunks, chunkId) ? installedChunks[chunkId] : undefined;
/******/ 			if(installedChunkData !== 0) { // 0 means "already installed".
/******/ 	
/******/ 				// a Promise means "currently loading".
/******/ 				if(installedChunkData) {
/******/ 					promises.push(installedChunkData[2]);
/******/ 				} else {
/******/ 					if(2574 != chunkId) {
/******/ 						// setup Promise in chunk cache
/******/ 						var promise = new Promise((resolve, reject) => (installedChunkData = installedChunks[chunkId] = [resolve, reject]));
/******/ 						promises.push(installedChunkData[2] = promise);
/******/ 	
/******/ 						// start chunk loading
/******/ 						var url = __webpack_require__.p + __webpack_require__.u(chunkId);
/******/ 						// create error before stack unwound to get useful stacktrace later
/******/ 						var error = new Error();
/******/ 						var loadingEnded = (event) => {
/******/ 							if(__webpack_require__.o(installedChunks, chunkId)) {
/******/ 								installedChunkData = installedChunks[chunkId];
/******/ 								if(installedChunkData !== 0) installedChunks[chunkId] = undefined;
/******/ 								if(installedChunkData) {
/******/ 									var errorType = event && (event.type === 'load' ? 'missing' : event.type);
/******/ 									var realSrc = event && event.target && event.target.src;
/******/ 									error.message = 'Loading chunk ' + chunkId + ' failed.\n(' + errorType + ': ' + realSrc + ')';
/******/ 									error.name = 'ChunkLoadError';
/******/ 									error.type = errorType;
/******/ 									error.request = realSrc;
/******/ 									installedChunkData[1](error);
/******/ 								}
/******/ 							}
/******/ 						};
/******/ 						__webpack_require__.l(url, loadingEnded, "chunk-" + chunkId, chunkId);
/******/ 					} else installedChunks[chunkId] = 0;
/******/ 				}
/******/ 			}
/******/ 	};
/******/ 	
/******/ 	// no prefetching
/******/ 	
/******/ 	// no preloaded
/******/ 	
/******/ 	// no HMR
/******/ 	
/******/ 	// no HMR manifest
/******/ 	
/******/ 	// no on chunks loaded
/******/ 	
/******/ 	// install a JSONP callback for chunk loading
/******/ 	var webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 		var [chunkIds, moreModules, runtime] = data;
/******/ 		// add "moreModules" to the modules object,
/******/ 		// then flag all "chunkIds" as loaded and fire callback
/******/ 		var moduleId, chunkId, i = 0;
/******/ 		if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 			for(moduleId in moreModules) {
/******/ 				if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 					__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 				}
/******/ 			}
/******/ 			if(runtime) var result = runtime(__webpack_require__);
/******/ 		}
/******/ 		if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 		for(;i < chunkIds.length; i++) {
/******/ 			chunkId = chunkIds[i];
/******/ 			if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 				installedChunks[chunkId][0]();
/******/ 			}
/******/ 			installedChunks[chunkId] = 0;
/******/ 		}
/******/ 	
/******/ 	}
/******/ 	
/******/ 	var chunkLoadingGlobal = self["webpackChunkdemo"] = self["webpackChunkdemo"] || [];
/******/ 	chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 	chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ })();
/******/ 
/************************************************************************/
/******/ 
/******/ // module cache are used so entry inlining is disabled
/******/ // startup
/******/ // Load entry module and return exports
/******/ var __webpack_exports__ = __webpack_require__(9347);
/******/ const __webpack_exports__get = __webpack_exports__.get;
/******/ const __webpack_exports__init = __webpack_exports__.init;
/******/ export { __webpack_exports__get as get, __webpack_exports__init as init };
/******/ 

//# sourceMappingURL=remoteEntry.js.map