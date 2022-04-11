'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const core = require('./core-a1350416.js');

const defineCustomElements = (win, options) => {
  return core.patchEsm().then(() => {
    core.bootstrapLazy([["web-map.cjs",[[0,"web-map",{"mapId":[1,"map-id"],"sceneId":[1,"scene-id"],"zoom":[2],"search":[4],"layerlist":[4],"legend":[4],"address":[1],"navigate":[4],"popup":[4],"querywhere":[1],"querylayer":[1],"filter":[4],"popupdocked":[4],"dockposition":[1],"highlight":[4],"scene":[4],"basemap":[1],"basemapselect":[4],"collapsewidgets":[4],"expandedwidget":[1],"center":[1],"list":[4],"listfields":[1],"listlayer":[1],"listwhere":[1],"listorderby":[1],"features":[32],"divId":[32]}]]]], options);
  });
};

exports.defineCustomElements = defineCustomElements;
