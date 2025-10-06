"use strict";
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
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
exports.InstagramDMPageHandler = void 0;
var lodash_es_1 = require("lodash-es");
var domUtils_1 = require("../../shared/domUtils");
var websites_1 = require("../../shared/websites");
var handler_1 = require("./handler");
var mutationObserver_1 = require("../../shared/mutationObserver");
var extension_1 = require("@dex/zod-helpers/schemas/extension");
// Use attribute selectors which are more stable than class names that might change
var SELECTORS = {
    // Target the main DM conversation header container
    DM_HEADER: 'div.x6s0dn4.x1bs97v6.x1q0q8m5 > div.x9f619.x1ja2u2z.x78zum5.x1n2onr6',
    // Target the profile info container within the header
    PROFILE_INFO: 'div.x9f619.x1ja2u2z.x78zum5.x1n2onr6',
    // Target the H2 element containing the user's name
    NAME_CONTAINER: 'h2.x1lliihq.x1plvlek.xryxfnj.x1n2onr6',
    // Target the profile image
    PROFILE_IMAGE: 'img[alt="User avatar"]',
    // Target profile links, but avoid navigation links
    PROFILE_LINK: 'a[href^="/"][role="link"], a[href^="/"][class*="_a6hd"]',
};
var InstagramDMPageHandler = /** @class */ (function (_super) {
    __extends(InstagramDMPageHandler, _super);
    function InstagramDMPageHandler() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.observer = null;
        /**
         * Handles page URL changes
         * Using arrow function to preserve 'this' context
         */
        _this.onPageChange = function (_url) { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                // Re-run when the page changes
                this.run();
                return [2 /*return*/];
            });
        }); };
        /**
         * Cleans up resources when handler is destroyed
         * Using arrow function to preserve 'this' context
         */
        _this.destroy = function () {
            _this.cleanup();
        };
        /**
         * Mutation callback that debounces the processing of the page
         */
        _this.mutationCallback = (0, lodash_es_1.debounce)(function (_mutations) {
            _this.processPage();
        }, 150);
        /**
         * Processes the page to extract profile data and add the Dex button
         */
        _this.processPage = function () {
            try {
                // Check if button already exists
                if (document.getElementById('rolodex-button')) {
                    return;
                }
                // Extract profile data
                var profileData = _this.extractProfileData();
                if (!(profileData === null || profileData === void 0 ? void 0 : profileData.slug)) {
                    return;
                }
                // Try to add the button
                var buttonAdded = _this.addDexButton();
                if (buttonAdded) {
                    window.rolodexData = profileData;
                }
            }
            catch (error) {
                // Silent fail
            }
        };
        /**
         * Extracts profile data from the Instagram DM page
         * @returns ExtensionContactData object or null if data cannot be extracted
         */
        _this.extractProfileData = function () {
            var _a;
            try {
                // Find the main DM header
                var dmHeader = document.querySelector(SELECTORS.DM_HEADER);
                if (!dmHeader) {
                    return null;
                }
                // Find the profile link within the DM header
                var profileLink = dmHeader.querySelector(SELECTORS.PROFILE_LINK);
                if (!profileLink) {
                    return null;
                }
                // Extract the profile slug from the href attribute
                var href = profileLink.getAttribute('href') || '';
                // Skip direct message links
                if (href.includes('direct/') || href === '/direct' || href.length <= 1) {
                    return null;
                }
                // Remove leading and trailing slashes
                var slug = href.replace(/^\//, '').replace(/\/$/, '');
                // Find the name from the H2 element
                var name_1 = '';
                // Look for the name container within the DM header
                var nameContainer = dmHeader.querySelector(SELECTORS.NAME_CONTAINER);
                if (nameContainer) {
                    // Look for a span with title attribute first
                    var titleSpan = nameContainer.querySelector('span[title]');
                    if (titleSpan) {
                        name_1 = titleSpan.getAttribute('title') || '';
                    }
                    else {
                        // Otherwise use the text content of the H2
                        name_1 = ((_a = nameContainer.textContent) === null || _a === void 0 ? void 0 : _a.trim()) || '';
                    }
                }
                // Find the profile image
                var imgSrc = '';
                var img = dmHeader.querySelector(SELECTORS.PROFILE_IMAGE);
                if (img) {
                    imgSrc = img.src;
                }
                return {
                    source: extension_1.ExtensionContactSource.instagram,
                    image_source: imgSrc,
                    name: name_1,
                    slug: slug,
                };
            }
            catch (error) {
                return null;
            }
        };
        /**
         * Adds the Dex button to the Instagram DM page
         * @returns boolean indicating whether the button was successfully added
         */
        _this.addDexButton = function () {
            var _a, _b, _c, _d, _e, _f;
            try {
                // Check if button already exists
                var addedButton = document.getElementById('rolodex-button');
                if (addedButton) {
                    return true;
                }
                // Find the DM header
                var dmHeader = document.querySelector(SELECTORS.DM_HEADER);
                if (!dmHeader) {
                    return false;
                }
                // Find the name container element and insert button after it
                var nameContainer = dmHeader.querySelector(SELECTORS.NAME_CONTAINER);
                if (nameContainer &&
                    ((_c = (_b = (_a = nameContainer.parentElement) === null || _a === void 0 ? void 0 : _a.parentElement) === null || _b === void 0 ? void 0 : _b.parentElement) === null || _c === void 0 ? void 0 : _c.parentElement)) {
                    (0, domUtils_1.insertDexButton)((_f = (_e = (_d = nameContainer.parentElement) === null || _d === void 0 ? void 0 : _d.parentElement) === null || _e === void 0 ? void 0 : _e.parentElement) === null || _f === void 0 ? void 0 : _f.parentElement, 'afterend', false, {
                        mt: '8px',
                        mr: '8px',
                    });
                    return true;
                }
                return false;
            }
            catch (error) {
                return false;
            }
        };
        return _this;
    }
    /**
     * Detects if the current page is an Instagram DM page
     */
    InstagramDMPageHandler.prototype.detect = function () {
        return (0, websites_1.isInstagramDMSite)();
    };
    /**
     * Initializes the handler and sets up observers for the Instagram DM page
     */
    InstagramDMPageHandler.prototype.run = function () {
        return __awaiter(this, void 0, void 0, function () {
            var targetNode;
            return __generator(this, function (_a) {
                // Clean up any existing observer
                this.cleanup();
                try {
                    targetNode = document.body;
                    if (!targetNode)
                        return [2 /*return*/];
                    // Create an observer instance linked to the callback function
                    this.observer = new MutationObserver(this.mutationCallback);
                    // Start observing
                    this.observer.observe(targetNode, __assign(__assign({}, mutationObserver_1.mutationObserverConfig), { attributeFilter: ['class', 'style', 'href'] }));
                    // Process the page immediately upon setup
                    this.processPage();
                }
                catch (error) {
                    // Silent fail
                }
                return [2 /*return*/];
            });
        });
    };
    /**
     * Handles messages from the background script
     */
    InstagramDMPageHandler.prototype.onMessage = function (_msg) { };
    /**
     * Cleans up observer and timeouts
     */
    InstagramDMPageHandler.prototype.cleanup = function () {
        // Clean up the observer
        if (this.observer) {
            this.observer.disconnect();
            this.observer = null;
        }
    };
    return InstagramDMPageHandler;
}(handler_1.Handler));
exports.InstagramDMPageHandler = InstagramDMPageHandler;
