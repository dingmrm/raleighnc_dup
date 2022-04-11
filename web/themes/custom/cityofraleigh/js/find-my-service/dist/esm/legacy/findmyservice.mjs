import { a as patchBrowser, b as bootstrapLazy } from './findmyservice-11701b28.js';
patchBrowser().then(function (resourcesUrl) {
    return bootstrapLazy([["find-my-service", [[0, "find-my-service", { "categories": [1], "layers": [1], "council": [4], "webmaps": [32], "maps": [32], "councilInfo": [32] }]]]], { resourcesUrl: resourcesUrl });
});
