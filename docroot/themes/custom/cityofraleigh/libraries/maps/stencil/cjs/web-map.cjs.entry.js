'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const core = require('./core-a1350416.js');

var commonjsGlobal = typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : typeof global !== 'undefined' ? global : typeof self !== 'undefined' ? self : {};

function unwrapExports (x) {
	return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
}

function createCommonjsModule(fn, module) {
	return module = { exports: {} }, fn(module, module.exports), module.exports;
}

var esriLoader = createCommonjsModule(function (module, exports) {
(function (global, factory) {
	 factory(exports) ;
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
    if (version === void 0) { version = DEFAULT_VERSION; }
    return "https://js.arcgis.com/" + version + "/";
}
/**
 * Get the CDN url for a the CSS for a given version and/or theme
 *
 * @param version Ex: '4.13', '3.30', or 'next'. Defaults to the latest 4.x version.
 */
function getCdnCssUrl(version) {
    if (version === void 0) { version = DEFAULT_VERSION; }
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
    if (options === void 0) { options = {}; }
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
    if (loadScriptOptions === void 0) { loadScriptOptions = {}; }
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

const WebMap = class {
    constructor(hostRef) {
        core.registerInstance(this, hostRef);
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
    async initializeMap() {
        try {
            const [WebMap, Map, MapView, esriConfig] = await esriLoader_3([
                'esri/WebMap',
                'esri/Map',
                'esri/views/MapView',
                'esri/config'
            ]);
            esriConfig.portalUrl = 'https://ral.maps.arcgis.com';
            let map;
            if (this.mapId) {
                map = new WebMap({ portalItem: { id: this.mapId } });
            }
            else {
                map = new Map({ basemap: this.basemap });
            }
            let popupconfig = {
                highlightEnabled: this.highlight,
                dockEnabled: this.popupdocked,
                dockOptions: {
                    position: this.dockposition,
                    buttonEnabled: false,
                    breakpoint: false
                }
            };
            return new MapView({ map: map, container: this.divId, popup: popupconfig });
        }
        catch (error) {
            console.log('EsriLoader: ', error);
        }
    }
    async initializeScene() {
        try {
            const [WebMap, WebScene, SceneView] = await esriLoader_3([
                'esri/WebMap',
                'esri/WebScene',
                'esri/views/SceneView'
            ]);
            let map;
            if (this.mapId) {
                map = new WebMap({ portalItem: { id: this.mapId } });
            }
            if (this.sceneId) {
                map = new WebScene({ portalItem: { id: this.sceneId } });
            }
            let popupconfig = {
                highlightEnabled: this.highlight,
                dockEnabled: this.popupdocked,
                dockOptions: {
                    position: this.dockposition,
                    buttonEnabled: false,
                    breakpoint: false
                }
            };
            return new SceneView({ map: map, container: this.element, popup: popupconfig });
        }
        catch (error) {
            console.log('EsriLoader: ', error);
        }
    }
    async initializeSearch(mapView) {
        try {
            const [Search] = await esriLoader_3([
                'esri/widgets/Search'
            ]);
            let search = new Search({ view: mapView, container: document.createElement("div"), popupEnabled: this.popup, resultGraphicEnabled: false });
            if (this.search) {
                mapView.ui.add({ component: search, position: 'top-left' });
            }
            return search;
        }
        catch (error) {
            console.log('EsriLoader: ', error);
        }
    }
    async initializeLayerList(mapView) {
        try {
            const [LayerList, Expand] = await esriLoader_3([
                'esri/widgets/LayerList',
                'esri/widgets/Expand'
            ]);
            let layerlist = new LayerList({ view: mapView, container: document.createElement("div") });
            if (this.collapsewidgets) {
                mapView.ui.add({ component: new Expand({ view: mapView, group: 'top-right', expandTooltip: 'Layers',
                        expandIconClass: "esri-icon-layers", content: layerlist.domNode, expanded: this.expandedwidget === 'layerlist' && ["xsmall"].indexOf(mapView.widthBreakpoint) === -1 }), position: 'top-right' });
            }
            else {
                mapView.ui.add({ component: layerlist, position: 'top-right' });
            }
        }
        catch (error) {
            console.log('EsriLoader: ', error);
        }
    }
    async initializeBaseMapGallery(mapView) {
        try {
            const [BasemapGallery, Expand] = await esriLoader_3([
                'esri/widgets/BasemapGallery',
                'esri/widgets/Expand'
            ]);
            let gallery = new BasemapGallery({ view: mapView, container: document.createElement("div") });
            if (this.collapsewidgets) {
                mapView.ui.add({ component: new Expand({ view: mapView, group: 'top-right', expandTooltip: 'Basemap Gallery',
                        expandIconClass: "esri-icon-basemap", content: gallery.domNode, expanded: this.expandedwidget === 'basemap' && ["xsmall"].indexOf(mapView.widthBreakpoint) === -1 }), position: 'top-right' });
            }
            else {
                mapView.ui.add({ component: gallery, position: 'top-right' });
            }
        }
        catch (error) {
            console.log('EsriLoader: ', error);
        }
    }
    async initializeLegend(mapView) {
        try {
            const [Legend, Expand] = await esriLoader_3([
                'esri/widgets/Legend',
                'esri/widgets/Expand'
            ]);
            let legend = new Legend({ view: mapView, container: document.createElement("div") });
            if (this.collapsewidgets) {
                mapView.ui.add({ component: new Expand({ view: mapView, group: 'top-right', expandTooltip: 'Legend',
                        expandIconClass: "esri-icon-layer-list", content: legend.domNode, expanded: this.expandedwidget === 'legend' && ["xsmall"].indexOf(mapView.widthBreakpoint) === -1 }), position: 'top-right' });
            }
            else {
                mapView.ui.add({ component: legend, position: 'top-right' });
            }
        }
        catch (error) {
            console.log('EsriLoader: ', error);
        }
    }
    query(mapView) {
        mapView.on('layerview-create', (layerView) => {
            if (layerView.layer.title === this.querylayer) {
                if (this.filter) {
                    layerView.layer.definitionExpression = this.querywhere;
                    layerView.layer.refresh();
                }
                layerView.layer.queryFeatures({ where: this.querywhere, returnGeometry: true, outSpatialReference: mapView.spatialReference, outFields: ['*'] }).then(result => {
                    if (result.features.length) {
                        let target = { target: result.features };
                        if (this.zoom) {
                            target.zoom = this.zoom;
                        }
                        mapView.goTo(target, { duration: 2500 });
                        if (this.popup) {
                            mapView.popup.open({ features: result.features });
                        }
                    }
                });
            }
        });
    }
    async createList(mapView) {
        try {
            const [Expand] = await esriLoader_3([
                'esri/widgets/Expand'
            ]);
            //let content = '<div class="panel-side"><h3>Road Closures</h3><ul id="graphics"><li>Loading&hellip;</li></ul></div>'
            mapView.ui.add({ component: new Expand({ view: mapView, group: 'top-right', expandTooltip: 'Layers',
                    expandIconClass: "esri-icon-menu", content: document.getElementById("graphics"), expanded: ["xsmall"].indexOf(mapView.widthBreakpoint) === -1 }), position: 'top-right' });
            mapView.on('layerview-create', (layerView) => {
                if (layerView.layer.title === this.listlayer) {
                    debugger;
                    layerView.layer.queryFeatures({ where: layerView.layer.definitionExpression, returnGeometry: true, outSpatialReference: mapView.spatialReference, outFields: [this.listfields.split(',')], orderByFields: [this.listorderby] }).then(result => {
                        this.features = [...result.features];
                    });
                }
            });
        }
        catch (error) {
            console.log('EsriLoader: ', error);
        }
    }
    mapLoaded(mapView) {
        if (this.search || this.address) {
            this.initializeSearch(mapView).then(search => {
                if (this.address) {
                    search.search(this.address);
                }
                search.goToOverride = (view, goToParams) => {
                    if (this.zoom) {
                        goToParams.target.zoom = this.zoom;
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
        mapView.when((mapView) => {
            this.mapView = mapView;
            if (this.basemap) {
                mapView.map.basemap = this.basemap;
            }
            if (this.center) {
                let center = this.center.split(',');
                let coords = [];
                for (let i = 0; i < center.length; i++) {
                    coords.push(parseFloat(center[i]));
                }
                mapView.goTo(coords);
            }
            if (this.querylayer && this.querywhere) {
                this.query(mapView);
            }
            if (this.listlayer && this.listfields) {
                this.createList(mapView);
            }
            let camera = mapView.camera.clone();
            camera.tilt = 60;
            mapView.camera = camera;
        });
    }
    componentDidLoad() {
        this.listfields = this.listfields;
        this.divId = this.getRandomString();
        if (!this.scene) {
            this.initializeMap().then((mapView) => {
                this.mapLoaded(mapView);
            });
        }
        else {
            this.initializeScene().then((mapView) => {
                this.mapLoaded(mapView);
            });
        }
    }
    zoomToFeature(feature) {
        this.mapView.goTo(feature.geometry);
    }
    render() {
        return (core.h("div", { class: "container" }, core.h("div", { id: this.divId }), core.h("div", { style: { display: (this.features.length) ? 'block' : 'none' }, class: "panel-side", id: "graphics" }, core.h("h3", null, this.listlayer), core.h("ul", null, this.features.map((feature) => core.h("li", { onClick: () => this.zoomToFeature(feature) }, this.listfields.split(',').map((listfield) => core.h("div", null, feature.attributes[listfield]))))))));
    }
    get element() { return core.getElement(this); }
    static get style() { return "\@import url(\"https://js.arcgis.com/4.12/esri/themes/light/main.css\");.container,.esri-view,body,html{height:100%;width:100%}.container,body,html{margin:0;font-family:sans-serif}:host{position:absolute;left:0;right:0;bottom:0;top:0}.panel-side{padding:2px;-webkit-box-sizing:border-box;box-sizing:border-box;width:300px;max-height:540px;color:#fff;background-color:rgba(0,0,0,.8);overflow:auto;z-index:60}.panel-side h3{padding:0 20px;margin:20px 0}.panel-side ul{list-style:none;margin:0;padding:0}.panel-side li{list-style:none;padding:10px 20px}.panel-result{cursor:pointer;margin:2px 0;background-color:rgba(0,0,0,.3)}.panel-result:focus,.panel-result:hover{color:orange;background-color:rgba(0,0,0,.75)}"; }
};

exports.web_map = WebMap;
