"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mutationObserverConfig = void 0;
exports.mutationObserverConfig = {
    childList: true, // Set to true if you want to observe the addition or removal of child nodes
    attributes: true, // Set to true if you want to observe changes to attributes
    subtree: true, // Set to true if changes to descendants of the target node should also be observed
    characterData: true, // Set to true if you want to observe changes to the data of a text node
};
