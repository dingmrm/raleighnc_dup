import { d as registerInstance, e as h } from './findmyservice-11701b28.js';
/* Copyright (c) 2017 Environmental Systems Research Institute, Inc.
 * Apache-2.0 */
var DEFAULT_VERSION = '4.12';
function parseVersion(version) {
    var match = version && version.match(/^(\d)\.(\d+)/);
    return match && {
        major: parseInt(match[1], 10),
        minor: parseInt(match[2], 10)
    };
}
/**
 * Get the CDN url for a given version
 *
 * @param version Ex: '4.12' or '3.29'. Defaults to the latest 4.x version.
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
 * @param version Ex: '4.12' or '3.29'. Defaults to the latest 4.x version.
 */
function getCdnCssUrl(version) {
    if (version === void 0) {
        version = DEFAULT_VERSION;
    }
    var baseUrl = getCdnUrl(version);
    var parsedVersion = parseVersion(version);
    if (parsedVersion.major === 3) {
        // NOTE: at 3.11 the CSS moved from the /js folder to the root
        var path = parsedVersion.minor <= 10 ? 'js/' : '';
        return "" + baseUrl + path + "esri/css/esri.css";
    }
    else {
        // assume 4.x
        return baseUrl + "esri/css/main.css";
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
var FindMyService = /** @class */ (function () {
    function FindMyService(hostRef) {
        registerInstance(this, hostRef);
        this.council = false;
        this.webmaps = [];
        this.maps = [];
        this.councilInfo = [];
        this.features = [];
    }
    FindMyService.prototype.initializeMap = function () {
        var _this = this;
        loadModules(['esri/portal/Portal', 'esri/widgets/Search', 'esri/WebMap', 'esri/layers/FeatureLayer', 'esri/tasks/Locator']).then(function (_a) {
            var Portal = _a[0], Search = _a[1], WebMap = _a[2], FeatureLayer = _a[3], Locator = _a[4];
            _this.search = new Search({
                container: 'searchDiv', includeDefaultSources: false,
                sources: [
                    {
                        locator: new Locator({ url: "https://maps.raleighnc.gov/arcgis/rest/services/Locators/FindMyService/GeocodeServer" }),
                        placeholder: "Search by address"
                    }
                ]
            });
            _this.search.on('select-result', function (selection) {
                _this.maps = [];
                var maps = [];
                _this.councilInfo = [];
                new FeatureLayer({ url: "https://maps.raleighnc.gov/arcgis/rest/services/Planning/Jurisdictions/MapServer/0" }).queryFeatureCount({
                    geometry: selection.result.feature.geometry, outFields: ['*'],
                    where: "LONG_NAME = 'RALEIGH'"
                }).then(function (count) {
                    _this.webmaps.forEach(function (map) {
                        if (map.portalItem.title.includes('Leaf') && count === 0) {
                            console.log('Leaf collection not available outside city limits');
                        }
                        else {
                            var featureCnt_1 = 0;
                            var showLayers_1 = [];
                            if (_this.layers) {
                                showLayers_1 = _this.layers.split(',');
                            }
                            var layers_1 = [];
                            map.layers.forEach(function (layer) {
                                if (showLayers_1.length === 0 || showLayers_1.includes(layer.title)) {
                                    layer.queryFeatures({ geometry: selection.result.feature.geometry, outFields: ['*'] }).then(function (featureSet) {
                                        layers_1 = layers_1.concat([{ title: layer.title, features: featureSet.features, id: layer.id }]);
                                        featureCnt_1 += featureSet.features.length;
                                        if (_this.council && layer.title.includes('City Council') && featureSet.features.length > 0) {
                                            console.log(featureSet.features[0]);
                                            featureSet.features[0].useDefaultPopupTemplate = false;
                                            featureSet.features[0].layer.popupTemplate.content[0].text = '<div style="padding:30px"><img alt="" src="{expression/expr0}" style="padding-right:1em;max-height:200px;"/>';
                                            featureSet.features[0].layer.popupTemplate.content[0].text += "<h5>{COUNCIL_PERSON}</h5><span>Raleigh City Council</span><div>District {COUNCIL_DIST}</div><div><a href='https://www.raleighnc.gov/services/government/city-council-and-committees'><span>Website </span></a></div></div>";
                                            featureSet.features[0].layer.popupTemplate.title = "";
                                            _this.councilInfo.push(featureSet.features[0]);
                                        }
                                        if (layers_1.length === map.layers.length || showLayers_1.length === layers_1.length) {
                                            layers_1.sort(function (a, b) {
                                                if (a.title < b.title) {
                                                    return -1;
                                                }
                                                if (a.title > b.title) {
                                                    return 0;
                                                }
                                            });
                                            maps = maps.concat([{ title: map.portalItem.title, featureCnt: featureCnt_1, layers: layers_1 }]);
                                        }
                                        if (maps.length === _this.webmaps.length) {
                                            maps.sort(function (a, b) {
                                                if (a.title < b.title) {
                                                    return -1;
                                                }
                                                if (a.title > b.title) {
                                                    return 0;
                                                }
                                            });
                                            _this.maps = maps.slice();
                                        }
                                    });
                                }
                            });
                        }
                    });
                });
            });
            var portal = new Portal();
            portal.load().then(function () {
                var queryParams = {
                    query: 'id: a8acaca3d4514d40bc7f302a8db291fb',
                    sortField: 'title'
                };
                portal.queryGroups(queryParams).then(function (result) {
                    if (result.results.length) {
                        queryParams = {
                            query: 'type: map',
                            sortField: 'title'
                        };
                        var categories_1 = [];
                        if (_this.categories) {
                            categories_1 = _this.categories.split(',');
                        }
                        result.results[0].queryItems(queryParams).then(function (result) {
                            if (result.results.length) {
                                result.results.forEach(function (item) {
                                    console.log(categories_1);
                                    if (categories_1.length === 0 || categories_1.includes(item.title)) {
                                        new WebMap({ portalItem: { id: item.id } }).loadAll().then(function (map) {
                                            map.layers.items.forEach(function (layer) {
                                                layer.features = [];
                                            });
                                            map.featureCnt = 0;
                                            _this.webmaps.push(map);
                                            if (_this.webmaps.length === result.results.length) {
                                                console.log(result.results);
                                                console.log(WebMap);
                                                _this.webmaps = _this.webmaps.slice();
                                            }
                                        });
                                    }
                                });
                            }
                        });
                    }
                });
            });
        });
    };
    FindMyService.prototype.componentDidLoad = function () {
        this.webmaps = [];
        this.initializeMap();
    };
    FindMyService.prototype.componentWillLoad = function () {
        if (this.search) {
            this.search.destroy();
        }
        if (document.getElementById('searchDiv')) {
            document.getElementById('searchDiv').innerHTML = '';
        }
        this.maps = [];
    };
    FindMyService.prototype.loadFeatureWidget = function (id, feature) {
        loadModules(['esri/widgets/Feature']).then(function (_a) {
            var Feature = _a[0];
            setTimeout(function () {
                var widget = new Feature({ container: id });
                widget.graphic = feature;
            }, 200);
        });
    };
    FindMyService.prototype.disconnectedCallback = function () {
        document.getElementById('councilDiv').innerHTML = '';
    };
    FindMyService.prototype.render = function () {
        var _this = this;
        return this.council ? (h("div", null, h("div", { id: 'searchDiv' }), h("div", { class: "o-layout-sidebar-after o-layout-sidebar-after--tight" }, this.councilInfo.map(function (info) {
            return h("div", { id: "councilDiv", class: "o-layout-sidebar-after__secondary" }, _this.loadFeatureWidget("councilDiv", info));
        }), h("ol", { class: "o-layout-grid o-layout-grid--3 o-layout-sidebar-after__primary" }, this.maps.map(function (webmap) {
            return webmap.featureCnt > 0 ? h("li", { class: "o-layout-grid__item" }, h("div", null, h("h3", null, webmap.title), webmap.layers.map(function (layer) {
                return layer.features.length > 0 ? h("div", null, layer.features.map(function (feature, i) {
                    return _this.council && layer.title.includes('City Council') ?
                        h("div", null)
                        :
                            h("div", { id: layer.id + '_' + i }, _this.loadFeatureWidget(layer.id + '_' + i, feature), h("br", null));
                }))
                    : h("div", null);
            })))
                : h("div", null);
        }))))) :
            (h("div", null, h("div", { id: 'searchDiv' }), h("div", null, h("ol", { class: "o-layout-grid o-layout-grid--3" }, this.maps.map(function (webmap) {
                return webmap.featureCnt > 0 ? h("li", { class: "o-layout-grid__item" }, h("div", null, h("h3", null, webmap.title), webmap.layers.map(function (layer) {
                    return layer.features.length > 0 ? h("div", null, layer.features.map(function (feature, i) {
                        return h("div", { id: layer.id + '_' + i }, _this.loadFeatureWidget(layer.id + '_' + i, feature), h("br", null));
                    }))
                        : h("div", null);
                })))
                    : h("div", null);
            })))));
    };
    Object.defineProperty(FindMyService, "style", {
        get: function () { return ""; },
        enumerable: true,
        configurable: true
    });
    return FindMyService;
}());
export { FindMyService as find_my_service };
