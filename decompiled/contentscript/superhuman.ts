"use strict";
// import { debounce } from 'lodash-es';
///import { Cookies } from 'webextension-polyfill';
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.SuperhumanHandler = void 0;
var lodash_es_1 = require("lodash-es");
var websites_1 = require("../../shared/websites");
var handler_1 = require("./handler");
var domUtils_1 = require("../../shared/domUtils");
var extension_1 = require("@dex/zod-helpers/schemas/extension");
var SuperhumanHandler = /** @class */ (function (_super) {
    __extends(SuperhumanHandler, _super);
    function SuperhumanHandler() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        // Relay messages from the background runtime to the content script
        // This is configured in contentscript.ts
        _this.onMessage = function (msg) {
            console.log('CONTENT SCRIPT: onMessage triggered in linkedIn connect handler', msg);
        };
        _this.updateRolodexData = function () {
            var _a, _b, _c, _d, _e, _f;
            var imageUrl = (0, domUtils_1.extractBackgroundImageUrl)((_b = (_a = document
                .querySelector('.Avatar-image[style*="background-image"]')) === null || _a === void 0 ? void 0 : _a.getAttribute('style')) !== null && _b !== void 0 ? _b : '');
            var newData = {
                name: (_c = document.querySelector('.ContactPane-name')) === null || _c === void 0 ? void 0 : _c.textContent,
                email: (_d = document.querySelector('.ContactPane-email')) === null || _d === void 0 ? void 0 : _d.textContent,
                location: (_e = document.querySelector('.ContactPane-location')) === null || _e === void 0 ? void 0 : _e.textContent,
                title: (_f = document.querySelector('.ContactPane-bio')) === null || _f === void 0 ? void 0 : _f.textContent,
                image_source: imageUrl,
                image_url: imageUrl,
                source: extension_1.ExtensionContactSource.superhuman,
            };
            console.log('updateRolodexData', newData);
            window.rolodexData = newData;
            return newData;
        };
        _this.onPageChange = function (url) { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                console.log('Superhuman Handler onPageChange', url);
                this.updateRolodexData();
                if (!document.querySelector('#rolodex-button')) {
                    this.run();
                }
                return [2 /*return*/];
            });
        }); };
        _this.insertSuperhumanButton = function () {
            var parentEl = document.querySelector('.ContactPane .ContactPane-contact');
            if (parentEl) {
                var rolodexData = _this.updateRolodexData();
                if (rolodexData.email) {
                    (0, domUtils_1.insertDexButton)(parentEl, 'beforeend', false);
                }
            }
        };
        // Helper method to relay data from the background script to the actual window using window.postMessage
        _this.callback = (0, lodash_es_1.debounce)(function (mutationsList) {
            console.log('mutation observer callback triggered', mutationsList);
            if (!document.querySelector('#rolodex-button')) {
                _this.insertSuperhumanButton();
            }
            // Even if the button exists, we want to re-update the data (for example, the avatar loads in after, etc)
            _this.updateRolodexData();
        }, 100);
        return _this;
    }
    SuperhumanHandler.prototype.detect = function () {
        console.log('superhumanhandler detect');
        return (0, websites_1.isSuperhumanSite)();
    };
    // This is run after the detect() method, as defined in contentscript.ts
    SuperhumanHandler.prototype.run = function () {
        return __awaiter(this, void 0, void 0, function () {
            var targetNode, config, observer;
            return __generator(this, function (_a) {
                // Listen to cotnent script messages from the page itself
                console.log('superhuman handler run and setting up mutation observer');
                targetNode = document.querySelector('.RightPane');
                config = {
                    childList: true, // Set to true if you want to observe the addition or removal of child nodes
                    attributes: true, // Set to true if you want to observe changes to attributes
                    subtree: true, // Set to true if changes to descendants of the target node should also be observed
                    characterData: true, // Set to true if you want to observe changes to the data of a text node
                };
                // Check if the target node exists before creating an observer
                if (targetNode) {
                    observer = new MutationObserver(this.callback);
                    // Start observing the target node for configured mutations
                    observer.observe(targetNode, config);
                    // Later, you can stop observing by calling observer.disconnect() if necessary
                }
                else {
                    console.log('Target node for mutation observation not found.');
                }
                return [2 /*return*/];
            });
        });
    };
    SuperhumanHandler.prototype.destroy = function () {
        console.log('superhuman handler destroy');
        return;
    };
    return SuperhumanHandler;
}(handler_1.Handler));
exports.SuperhumanHandler = SuperhumanHandler;
