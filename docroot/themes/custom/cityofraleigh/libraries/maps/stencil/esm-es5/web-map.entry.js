var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
import { r as registerInstance, h, g as getElement } from './core-acaf4fd9.js';
var commonjsGlobal = typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : typeof global !== 'undefined' ? global : typeof self !== 'undefined' ? self : {};
function unwrapExports(x) {
    return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
}
function createCommonjsModule(fn, module) {
    return module = { exports: {} }, fn(module, module.exports), module.exports;
}
var esriLoader = createCommonjsModule(function (module, exports) {
    (function (global, factory) {
        factory(exports);
    }(commonjsGlobal, (function (exports) {
        /* Copyright (c) 2017 Environmental Systems Research Institute, Inc.
         * Apache-2.0 */
        var DEFAULT_VERSION = '4.13';
        var NEXT = 'next';
        function parseVersion(version) {
            if (version.toLowerCase() === NEXT) {
                return NEXT;
            }
            var match = version && version.match(/^(\d)\.(\d+)/);
            return match && {
                major: parseInt(match[1], 10),
                minor: parseInt(match[2], 10)
            };
        }
        /**
         * Get the CDN url for a given version
         *
         * @param version Ex: '4.13' or '3.30'. Defaults to the latest 4.x version.
         */
        function getCdnUrl(version) {
            if (version === void 0) {
                version = DEFAULT_VERSION;
            }
            return "https://js.arcgis.com/" + version + "/";
        }
        /**
         * Get the CDN url for a the CSS for a given version and/or theme
         *
         * @param version Ex: '4.13', '3.30', or 'next'. Defaults to the latest 4.x version.
         */
        function getCdnCssUrl(version) {
            if (version === void 0) {
                version = DEFAULT_VERSION;
            }
            var baseUrl = getCdnUrl(version);
            var parsedVersion = parseVersion(version);
            if (parsedVersion !== NEXT && parsedVersion.major === 3) {
                // NOTE: at 3.11 the CSS moved from the /js folder to the root
                var path = parsedVersion.minor <= 10 ? 'js/' : '';
                return "" + baseUrl + path + "esri/css/esri.css";
            }
            else {
                // assume 4.x
                return baseUrl + "esri/themes/light/main.css";
            }
        }
        /* Copyright (c) 2017 Environmental Systems Research Institute, Inc.
         * Apache-2.0 */
        function createStylesheetLink(href) {
            var link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = href;
            return link;
        }
        function insertLink(link, before) {
            if (before) {
                // the link should be inserted before a specific node
                var beforeNode = document.querySelector(before);
                beforeNode.parentNode.insertBefore(link, beforeNode);
            }
            else {
                // append the link to then end of the head tag
                document.head.appendChild(link);
            }
        }
        // check if the css url has been injected or added manually
        function getCss(url) {
            return document.querySelector("link[href*=\"" + url + "\"]");
        }
        function getCssUrl(urlOrVersion) {
            return !urlOrVersion || parseVersion(urlOrVersion)
                // if it's a valid version string return the CDN URL
                ? getCdnCssUrl(urlOrVersion)
                // otherwise assume it's a URL and return that
                : urlOrVersion;
        }
        // lazy load the CSS needed for the ArcGIS API
        function loadCss(urlOrVersion, before) {
            var url = getCssUrl(urlOrVersion);
            var link = getCss(url);
            if (!link) {
                // create & load the css link
                link = createStylesheetLink(url);
                insertLink(link, before);
            }
            return link;
        }
        /* Copyright (c) 2017 Environmental Systems Research Institute, Inc.
         * Apache-2.0 */
        var isBrowser = typeof window !== 'undefined';
        // allow consuming libraries to provide their own Promise implementations
        var utils = {
            Promise: isBrowser ? window['Promise'] : undefined
        };
        /* Copyright (c) 2017 Environmental Systems Research Institute, Inc.
         * Apache-2.0 */
        function createScript(url) {
            var script = document.createElement('script');
            script.type = 'text/javascript';
            script.src = url;
            script.setAttribute('data-esri-loader', 'loading');
            return script;
        }
        // add a one-time load handler to script
        // and optionally add a one time error handler as well
        function handleScriptLoad(script, callback, errback) {
            var onScriptError;
            if (errback) {
                // set up an error handler as well
                onScriptError = handleScriptError(script, errback);
            }
            var onScriptLoad = function () {
                // pass the script to the callback
                callback(script);
                // remove this event listener
                script.removeEventListener('load', onScriptLoad, false);
                if (onScriptError) {
                    // remove the error listener as well
                    script.removeEventListener('error', onScriptError, false);
                }
            };
            script.addEventListener('load', onScriptLoad, false);
        }
        // add a one-time error handler to the script
        function handleScriptError(script, callback) {
            var onScriptError = function (e) {
                // reject the promise and remove this event listener
                callback(e.error || new Error("There was an error attempting to load " + script.src));
                // remove this event listener
                script.removeEventListener('error', onScriptError, false);
            };
            script.addEventListener('error', onScriptError, false);
            return onScriptError;
        }
        // get the script injected by this library
        function getScript() {
            return document.querySelector('script[data-esri-loader]');
        }
        // has ArcGIS API been loaded on the page yet?
        function isLoaded() {
            var globalRequire = window['require'];
            // .on() ensures that it's Dojo's AMD loader
            return globalRequire && globalRequire.on;
        }
        // load the ArcGIS API on the page
        function loadScript(options) {
            if (options === void 0) {
                options = {};
            }
            // URL to load
            var version = options.version;
            var url = options.url || getCdnUrl(version);
            return new utils.Promise(function (resolve, reject) {
                var script = getScript();
                if (script) {
                    // the API is already loaded or in the process of loading...
                    // NOTE: have to test against scr attribute value, not script.src
                    // b/c the latter will return the full url for relative paths
                    var src = script.getAttribute('src');
                    if (src !== url) {
                        // potentially trying to load a different version of the API
                        reject(new Error("The ArcGIS API for JavaScript is already loaded (" + src + ")."));
                    }
                    else {
                        if (isLoaded()) {
                            // the script has already successfully loaded
                            resolve(script);
                        }
                        else {
                            // wait for the script to load and then resolve
                            handleScriptLoad(script, resolve, reject);
                        }
                    }
                }
                else {
                    if (isLoaded()) {
                        // the API has been loaded by some other means
                        // potentially trying to load a different version of the API
                        reject(new Error("The ArcGIS API for JavaScript is already loaded."));
                    }
                    else {
                        // this is the first time attempting to load the API
                        var css = options.css;
                        if (css) {
                            var useVersion = css === true;
                            // load the css before loading the script
                            loadCss(useVersion ? version : css, options.insertCssBefore);
                        }
                        if (options.dojoConfig) {
                            // set dojo configuration parameters before loading the script
                            window['dojoConfig'] = options.dojoConfig;
                        }
                        // create a script object whose source points to the API
                        script = createScript(url);
                        // _currentUrl = url;
                        // once the script is loaded...
                        handleScriptLoad(script, function () {
                            // update the status of the script
                            script.setAttribute('data-esri-loader', 'loaded');
                            // return the script
                            resolve(script);
                        }, reject);
                        // load the script
                        document.body.appendChild(script);
                    }
                }
            });
        }
        /* Copyright (c) 2017 Environmental Systems Research Institute, Inc.
         * Apache-2.0 */
        // wrap Dojo's require() in a promise
        function requireModules(modules) {
            return new utils.Promise(function (resolve, reject) {
                // If something goes wrong loading the esri/dojo scripts, reject with the error.
                var errorHandler = window['require'].on('error', reject);
                window['require'](modules, function () {
                    var args = [];
                    for (var _i = 0; _i < arguments.length; _i++) {
                        args[_i] = arguments[_i];
                    }
                    // remove error handler
                    errorHandler.remove();
                    // Resolve with the parameters from dojo require as an array.
                    resolve(args);
                });
            });
        }
        // returns a promise that resolves with an array of the required modules
        // also will attempt to lazy load the ArcGIS API if it has not already been loaded
        function loadModules(modules, loadScriptOptions) {
            if (loadScriptOptions === void 0) {
                loadScriptOptions = {};
            }
            if (!isLoaded()) {
                // script is not yet loaded, is it in the process of loading?
                var script = getScript();
                var src = script && script.getAttribute('src');
                if (!loadScriptOptions.url && src) {
                    // script is still loading and user did not specify a URL
                    // in this case we want to default to the URL that's being loaded
                    // instead of defaulting to the latest 4.x URL
                    loadScriptOptions.url = src;
                }
                // attempt to load the script then load the modules
                return loadScript(loadScriptOptions).then(function () { return requireModules(modules); });
            }
            else {
                // script is already loaded, just load the modules
                return requireModules(modules);
            }
        }
        /*
          Copyright (c) 2017 Esri
          Licensed under the Apache License, Version 2.0 (the "License");
          you may not use this file except in compliance with the License.
          You may obtain a copy of the License at
            http://www.apache.org/licenses/LICENSE-2.0
          Unless required by applicable law or agreed to in writing, software
          distributed under the License is distributed on an "AS IS" BASIS,
          WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
          See the License for the specific language governing permissions and
          limitations under the License.
        */
        // re-export the functions that are part of the public API
        // NOTE: rollup ignores the default export
        // and builds the UMD namespace out of the above named exports
        // so this is only needed so that consumers of the ESM build
        // can do esriLoader.loadModules(), etc
        // TODO: remove this next breaking change
        var esriLoader = {
            getScript: getScript,
            isLoaded: isLoaded,
            loadModules: loadModules,
            loadScript: loadScript,
            loadCss: loadCss,
            utils: utils
        };
        exports.getScript = getScript;
        exports.isLoaded = isLoaded;
        exports.loadModules = loadModules;
        exports.loadScript = loadScript;
        exports.loadCss = loadCss;
        exports.utils = utils;
        exports['default'] = esriLoader;
        Object.defineProperty(exports, '__esModule', { value: true });
    })));
});
unwrapExports(esriLoader);
var esriLoader_3 = esriLoader.loadModules;
var WebMap = /** @class */ (function () {
    function class_1(hostRef) {
        registerInstance(this, hostRef);
        this.search = false;
        this.layerlist = false;
        this.legend = false;
        this.navigate = true;
        this.popup = true;
        this.filter = false;
        this.popupdocked = false;
        this.dockposition = 'auto';
        this.highlight = true;
        this.scene = false;
        this.basemapselect = false;
        this.collapsewidgets = true;
        this.list = false;
        this.listfields = "";
        this.listwhere = "1=1";
        this.listorderby = "";
        this.features = [];
        this.divId = "";
        this.getRandomString = function () {
            var x = 2147483648;
            return Math.floor(Math.random() * x).toString(36) +
                Math.abs(Math.floor(Math.random() * x) ^ +new Date()).toString(36);
        };
    }
    class_1.prototype.initializeMap = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _a, WebMap_1, Map, MapView, esriConfig, map, popupconfig, error_1;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, esriLoader_3([
                                'esri/WebMap',
                                'esri/Map',
                                'esri/views/MapView',
                                'esri/config'
                            ])];
                    case 1:
                        _a = _b.sent(), WebMap_1 = _a[0], Map = _a[1], MapView = _a[2], esriConfig = _a[3];
                        esriConfig.portalUrl = 'https://ral.maps.arcgis.com';
                        map = void 0;
                        if (this.mapId) {
                            map = new WebMap_1({ portalItem: { id: this.mapId } });
                        }
                        else {
                            map = new Map({ basemap: this.basemap });
                        }
                        popupconfig = {
                            highlightEnabled: this.highlight,
                            dockEnabled: this.popupdocked,
                            dockOptions: {
                                position: this.dockposition,
                                buttonEnabled: false,
                                breakpoint: false
                            }
                        };
                        return [2 /*return*/, new MapView({ map: map, container: this.divId, popup: popupconfig })];
                    case 2:
                        error_1 = _b.sent();
                        console.log('EsriLoader: ', error_1);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    class_1.prototype.initializeScene = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _a, WebMap_2, WebScene, SceneView, map, popupconfig, error_2;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, esriLoader_3([
                                'esri/WebMap',
                                'esri/WebScene',
                                'esri/views/SceneView'
                            ])];
                    case 1:
                        _a = _b.sent(), WebMap_2 = _a[0], WebScene = _a[1], SceneView = _a[2];
                        map = void 0;
                        if (this.mapId) {
                            map = new WebMap_2({ portalItem: { id: this.mapId } });
                        }
                        if (this.sceneId) {
                            map = new WebScene({ portalItem: { id: this.sceneId } });
                        }
                        popupconfig = {
                            highlightEnabled: this.highlight,
                            dockEnabled: this.popupdocked,
                            dockOptions: {
                                position: this.dockposition,
                                buttonEnabled: false,
                                breakpoint: false
                            }
                        };
                        return [2 /*return*/, new SceneView({ map: map, container: this.element, popup: popupconfig })];
                    case 2:
                        error_2 = _b.sent();
                        console.log('EsriLoader: ', error_2);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    class_1.prototype.initializeSearch = function (mapView) {
        return __awaiter(this, void 0, void 0, function () {
            var Search, search, error_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, esriLoader_3([
                                'esri/widgets/Search'
                            ])];
                    case 1:
                        Search = (_a.sent())[0];
                        search = new Search({ view: mapView, container: document.createElement("div"), popupEnabled: this.popup, resultGraphicEnabled: false });
                        if (this.search) {
                            mapView.ui.add({ component: search, position: 'top-left' });
                        }
                        return [2 /*return*/, search];
                    case 2:
                        error_3 = _a.sent();
                        console.log('EsriLoader: ', error_3);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    class_1.prototype.initializeLayerList = function (mapView) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, LayerList, Expand, layerlist, error_4;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, esriLoader_3([
                                'esri/widgets/LayerList',
                                'esri/widgets/Expand'
                            ])];
                    case 1:
                        _a = _b.sent(), LayerList = _a[0], Expand = _a[1];
                        layerlist = new LayerList({ view: mapView, container: document.createElement("div") });
                        if (this.collapsewidgets) {
                            mapView.ui.add({ component: new Expand({ view: mapView, group: 'top-right', expandTooltip: 'Layers',
                                    expandIconClass: "esri-icon-layers", content: layerlist.domNode, expanded: this.expandedwidget === 'layerlist' && ["xsmall"].indexOf(mapView.widthBreakpoint) === -1 }), position: 'top-right' });
                        }
                        else {
                            mapView.ui.add({ component: layerlist, position: 'top-right' });
                        }
                        return [3 /*break*/, 3];
                    case 2:
                        error_4 = _b.sent();
                        console.log('EsriLoader: ', error_4);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    class_1.prototype.initializeBaseMapGallery = function (mapView) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, BasemapGallery, Expand, gallery, error_5;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, esriLoader_3([
                                'esri/widgets/BasemapGallery',
                                'esri/widgets/Expand'
                            ])];
                    case 1:
                        _a = _b.sent(), BasemapGallery = _a[0], Expand = _a[1];
                        gallery = new BasemapGallery({ view: mapView, container: document.createElement("div") });
                        if (this.collapsewidgets) {
                            mapView.ui.add({ component: new Expand({ view: mapView, group: 'top-right', expandTooltip: 'Basemap Gallery',
                                    expandIconClass: "esri-icon-basemap", content: gallery.domNode, expanded: this.expandedwidget === 'basemap' && ["xsmall"].indexOf(mapView.widthBreakpoint) === -1 }), position: 'top-right' });
                        }
                        else {
                            mapView.ui.add({ component: gallery, position: 'top-right' });
                        }
                        return [3 /*break*/, 3];
                    case 2:
                        error_5 = _b.sent();
                        console.log('EsriLoader: ', error_5);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    class_1.prototype.initializeLegend = function (mapView) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, Legend, Expand, legend, error_6;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, esriLoader_3([
                                'esri/widgets/Legend',
                                'esri/widgets/Expand'
                            ])];
                    case 1:
                        _a = _b.sent(), Legend = _a[0], Expand = _a[1];
                        legend = new Legend({ view: mapView, container: document.createElement("div") });
                        if (this.collapsewidgets) {
                            mapView.ui.add({ component: new Expand({ view: mapView, group: 'top-right', expandTooltip: 'Legend',
                                    expandIconClass: "esri-icon-layer-list", content: legend.domNode, expanded: this.expandedwidget === 'legend' && ["xsmall"].indexOf(mapView.widthBreakpoint) === -1 }), position: 'top-right' });
                        }
                        else {
                            mapView.ui.add({ component: legend, position: 'top-right' });
                        }
                        return [3 /*break*/, 3];
                    case 2:
                        error_6 = _b.sent();
                        console.log('EsriLoader: ', error_6);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    class_1.prototype.query = function (mapView) {
        var _this = this;
        mapView.on('layerview-create', function (layerView) {
            if (layerView.layer.title === _this.querylayer) {
                if (_this.filter) {
                    layerView.layer.definitionExpression = _this.querywhere;
                    layerView.layer.refresh();
                }
                layerView.layer.queryFeatures({ where: _this.querywhere, returnGeometry: true, outSpatialReference: mapView.spatialReference, outFields: ['*'] }).then(function (result) {
                    if (result.features.length) {
                        var target = { target: result.features };
                        if (_this.zoom) {
                            target.zoom = _this.zoom;
                        }
                        mapView.goTo(target, { duration: 2500 });
                        if (_this.popup) {
                            mapView.popup.open({ features: result.features });
                        }
                    }
                });
            }
        });
    };
    class_1.prototype.createList = function (mapView) {
        return __awaiter(this, void 0, void 0, function () {
            var Expand, error_7;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, esriLoader_3([
                                'esri/widgets/Expand'
                            ])];
                    case 1:
                        Expand = (_a.sent())[0];
                        //let content = '<div class="panel-side"><h3>Road Closures</h3><ul id="graphics"><li>Loading&hellip;</li></ul></div>'
                        mapView.ui.add({ component: new Expand({ view: mapView, group: 'top-right', expandTooltip: 'Layers',
                                expandIconClass: "esri-icon-menu", content: document.getElementById("graphics"), expanded: ["xsmall"].indexOf(mapView.widthBreakpoint) === -1 }), position: 'top-right' });
                        mapView.on('layerview-create', function (layerView) {
                            if (layerView.layer.title === _this.listlayer) {
                                debugger;
                                layerView.layer.queryFeatures({ where: layerView.layer.definitionExpression, returnGeometry: true, outSpatialReference: mapView.spatialReference, outFields: [_this.listfields.split(',')], orderByFields: [_this.listorderby] }).then(function (result) {
                                    _this.features = result.features.slice();
                                });
                            }
                        });
                        return [3 /*break*/, 3];
                    case 2:
                        error_7 = _a.sent();
                        console.log('EsriLoader: ', error_7);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    class_1.prototype.mapLoaded = function (mapView) {
        var _this = this;
        if (this.search || this.address) {
            this.initializeSearch(mapView).then(function (search) {
                if (_this.address) {
                    search.search(_this.address);
                }
                search.goToOverride = function (view, goToParams) {
                    if (_this.zoom) {
                        goToParams.target.zoom = _this.zoom;
                    }
                    view.graphics.add({ symbol: {
                            type: "picture-marker",
                            url: "marker.svg",
                            width: "48px",
                            height: "48px",
                            yoffset: 4
                        }, geometry: goToParams.target.target
                    });
                    return view.goTo(goToParams.target, goToParams.options);
                };
            });
        }
        if (this.layerlist) {
            this.initializeLayerList(mapView);
        }
        if (this.basemapselect) {
            this.initializeBaseMapGallery(mapView);
        }
        if (this.legend) {
            this.initializeLegend(mapView);
        }
        if (this.zoom && !this.querylayer) {
            mapView.zoom = this.zoom;
        }
        if (!this.navigate) {
            mapView.ui.remove('zoom');
            mapView.on("drag", function (event) {
                // prevents panning with the mouse drag event
                event.stopPropagation();
            });
            mapView.on("key-down", function (event) {
                // prevents panning with the arrow keys
                var keyPressed = event.key;
                if (keyPressed.slice(0, 5) === "Arrow") {
                    event.stopPropagation();
                }
                var prohibitedKeys = ["+", "-", "Shift", "_", "="];
                var keyPressed = event.key;
                if (prohibitedKeys.indexOf(keyPressed) !== -1) {
                    event.stopPropagation();
                }
            });
            mapView.on("mouse-wheel", function (event) {
                event.stopPropagation();
            });
            mapView.on("double-click", function (event) {
                event.stopPropagation();
            });
            mapView.on("double-click", ["Control"], function (event) {
                event.stopPropagation();
            });
            mapView.on("drag", ["Shift"], function (event) {
                event.stopPropagation();
            });
            mapView.on("drag", ["Shift", "Control"], function (event) {
                event.stopPropagation();
            });
        }
        mapView.when(function (mapView) {
            _this.mapView = mapView;
            if (_this.basemap) {
                mapView.map.basemap = _this.basemap;
            }
            if (_this.center) {
                var center = _this.center.split(',');
                var coords = [];
                for (var i = 0; i < center.length; i++) {
                    coords.push(parseFloat(center[i]));
                }
                mapView.goTo(coords);
            }
            if (_this.querylayer && _this.querywhere) {
                _this.query(mapView);
            }
            if (_this.listlayer && _this.listfields) {
                _this.createList(mapView);
            }
            var camera = mapView.camera.clone();
            camera.tilt = 60;
            mapView.camera = camera;
        });
    };
    class_1.prototype.componentDidLoad = function () {
        var _this = this;
        this.listfields = this.listfields;
        this.divId = this.getRandomString();
        if (!this.scene) {
            this.initializeMap().then(function (mapView) {
                _this.mapLoaded(mapView);
            });
        }
        else {
            this.initializeScene().then(function (mapView) {
                _this.mapLoaded(mapView);
            });
        }
    };
    class_1.prototype.zoomToFeature = function (feature) {
        this.mapView.goTo(feature.geometry);
    };
    class_1.prototype.render = function () {
        var _this = this;
        return (h("div", { class: "container" }, h("div", { id: this.divId }), h("div", { style: { display: (this.features.length) ? 'block' : 'none' }, class: "panel-side", id: "graphics" }, h("h3", null, this.listlayer), h("ul", null, this.features.map(function (feature) { return h("li", { onClick: function () { return _this.zoomToFeature(feature); } }, _this.listfields.split(',').map(function (listfield) { return h("div", null, feature.attributes[listfield]); })); })))));
    };
    Object.defineProperty(class_1.prototype, "element", {
        get: function () { return getElement(this); },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(class_1, "style", {
        get: function () { return "\@import url(\"https://js.arcgis.com/4.12/esri/themes/light/main.css\");.container,.esri-view,body,html{height:100%;width:100%}.container,body,html{margin:0;font-family:sans-serif}:host{position:absolute;left:0;right:0;bottom:0;top:0}.panel-side{padding:2px;-webkit-box-sizing:border-box;box-sizing:border-box;width:300px;max-height:540px;color:#fff;background-color:rgba(0,0,0,.8);overflow:auto;z-index:60}.panel-side h3{padding:0 20px;margin:20px 0}.panel-side ul{list-style:none;margin:0;padding:0}.panel-side li{list-style:none;padding:10px 20px}.panel-result{cursor:pointer;margin:2px 0;background-color:rgba(0,0,0,.3)}.panel-result:focus,.panel-result:hover{color:orange;background-color:rgba(0,0,0,.75)}"; },
        enumerable: true,
        configurable: true
    });
    return class_1;
}());
export { WebMap as web_map };
