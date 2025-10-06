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
exports.FacebookPageHandler = void 0;
var lodash_es_1 = require("lodash-es");
var domUtils_1 = require("../../shared/domUtils");
var websites_1 = require("../../shared/websites");
var handler_1 = require("./handler");
var mutationObserver_1 = require("../../shared/mutationObserver");
var extension_1 = require("@dex/zod-helpers/schemas/extension");
// Selector for the Facebook profile header containing the user's name
var FACEBOOK_HEADER_SELECTOR = '.x1xmf6yo h1';
// Maximum number of retry attempts for finding DOM elements
var MAX_RETRY_ATTEMPTS = 5;
var RETRY_DELAY_MS = 500;
/**
 * Handler for Facebook profile pages.
 * Monitors DOM changes to inject Dex button and extract profile data.
 * Uses MutationObserver to handle dynamic content loading on Facebook.
 */
var FacebookPageHandler = /** @class */ (function (_super) {
    __extends(FacebookPageHandler, _super);
    function FacebookPageHandler() {
        var _this = _super.call(this) || this;
        _this.retryCount = 0;
        _this.retryTimeout = null;
        /**
         * Cleanup method to disconnect observer and clear timeouts.
         * Called when the handler needs to be destroyed.
         */
        _this.destroy = function () {
            var _a;
            (_a = _this.observer) === null || _a === void 0 ? void 0 : _a.disconnect();
            if (_this.retryTimeout) {
                clearTimeout(_this.retryTimeout);
                _this.retryTimeout = null;
            }
            return;
        };
        /**
         * Debounced callback for MutationObserver.
         * Extracts profile data and injects Dex button when profile is detected.
         * Debouncing prevents excessive processing during rapid DOM changes.
         */
        _this.callback = (0, lodash_es_1.debounce)(function () {
            try {
                var profileData = _this.setProfileData();
                // Only proceed if we have a valid Facebook profile slug
                if (!(profileData === null || profileData === void 0 ? void 0 : profileData.slug)) {
                    console.debug('FacebookPageHandler: No valid profile slug found');
                    return;
                }
                _this.addDexButtonToProfile();
            }
            catch (error) {
                console.error('FacebookPageHandler: Error in mutation callback', error);
            }
        }, 100);
        return _this;
    }
    /**
     * Detects if the current page is a Facebook site.
     * @returns {boolean} True if on Facebook, false otherwise
     */
    FacebookPageHandler.prototype.detect = function () {
        var is = (0, websites_1.isFacebookSite)();
        if (is) {
            console.info('Detected facebook page.');
        }
        return is;
    };
    /**
     * Initializes the handler and sets up DOM observation.
     * Implements retry logic for cases where Facebook's content loads slowly.
     */
    FacebookPageHandler.prototype.run = function () {
        return __awaiter(this, void 0, void 0, function () {
            var targetNode;
            var _this = this;
            var _a, _b;
            return __generator(this, function (_c) {
                targetNode = document.querySelector('div.x78zum5.xdt5ytf.x1n2onr6.xat3117.xxzkxad');
                // If target node not found, implement retry logic
                if (!targetNode) {
                    if (this.retryCount < MAX_RETRY_ATTEMPTS) {
                        this.retryCount++;
                        console.info("FacebookPageHandler: Target node not found, retrying... (".concat(this.retryCount, "/").concat(MAX_RETRY_ATTEMPTS, ")"));
                        this.retryTimeout = setTimeout(function () {
                            _this.run();
                        }, RETRY_DELAY_MS);
                        return [2 /*return*/];
                    }
                    console.error('FacebookPageHandler: Failed to find target node after maximum retries');
                    return [2 /*return*/];
                }
                // Reset retry count on success
                this.retryCount = 0;
                // Initialize MutationObserver if not already created
                this.observer = (_a = this.observer) !== null && _a !== void 0 ? _a : new MutationObserver(this.callback);
                (_b = this.observer) === null || _b === void 0 ? void 0 : _b.observe(targetNode, mutationObserver_1.mutationObserverConfig);
                // Immediately check for profile data on first run
                this.callback([], this.observer);
                return [2 /*return*/];
            });
        });
    };
    /**
     * Handles messages from the background script.
     * Currently not implemented but required by Handler interface.
     * @param {FromBackgroundRuntimeMessages} _msg - Message from background script
     */
    FacebookPageHandler.prototype.onMessage = function (_msg) { };
    /**
     * Extracts and sets profile data from the current Facebook page.
     * @returns {ExtensionContactData} Profile data object or null if extraction fails
     */
    FacebookPageHandler.prototype.setProfileData = function () {
        var _a;
        // Extract Facebook username/ID from URL
        var slug = (0, domUtils_1.getFacebookSlug)(document.body.baseURI);
        // Find the profile header element containing the user's name
        var profileTitleEl = document.querySelector(FACEBOOK_HEADER_SELECTOR);
        if (!profileTitleEl) {
            console.debug('FacebookPageHandler: Profile header element not found');
            return null;
        }
        // Clone the name element to avoid modifying the actual DOM
        var profileName = profileTitleEl === null || profileTitleEl === void 0 ? void 0 : profileTitleEl.cloneNode(true);
        // Remove any badge/verification elements from the name
        if (profileName && (profileName === null || profileName === void 0 ? void 0 : profileName.hasChildNodes())) {
            profileName === null || profileName === void 0 ? void 0 : profileName.removeChild(profileName === null || profileName === void 0 ? void 0 : profileName.lastChild);
        }
        // Create the contact data object
        var dexObj = {
            name: (0, domUtils_1.parsePersonName)((_a = profileName === null || profileName === void 0 ? void 0 : profileName.textContent) !== null && _a !== void 0 ? _a : ''),
            source: extension_1.ExtensionContactSource.facebook,
            slug: slug,
        };
        // Attempt to extract profile image
        try {
            // Facebook uses SVG elements for profile images with aria-label matching the person's name
            // If there is no person name, we cannot reliably extract the image
            var profileImageElement = (dexObj === null || dexObj === void 0 ? void 0 : dexObj.name)
                ? document.querySelector("svg[role=\"img\"][aria-label=\"".concat(dexObj === null || dexObj === void 0 ? void 0 : dexObj.name, "\"]"))
                : null;
            // The actual image is within an <image> tag inside the SVG
            var imageElement = profileImageElement
                ? profileImageElement === null || profileImageElement === void 0 ? void 0 : profileImageElement.querySelector('image')
                : null;
            // Extract the image URL from the xlink:href attribute
            var imageSrc = imageElement
                ? imageElement === null || imageElement === void 0 ? void 0 : imageElement.getAttribute('xlink:href')
                : null;
            // Set both image_source and image_url for compatibility
            dexObj.image_source = imageSrc;
            dexObj.image_url = imageSrc;
        }
        catch (e) {
            console.warn('FacebookPageHandler: Error extracting profile image', e);
            // Continue without image - not critical for functionality
        }
        // Store data globally for access by extension popup/background script
        window.rolodexData = dexObj;
        console.debug('FacebookPageHandler: Profile data extracted', {
            name: dexObj.name,
            slug: dexObj.slug,
            hasImage: !!dexObj.image_url
        });
        return dexObj;
    };
    /**
     * Injects the Dex button into the Facebook profile page.
     * Inserts button directly after the h1 element.
     */
    FacebookPageHandler.prototype.addDexButtonToProfile = function () {
        // Check if button already exists to avoid duplicates
        if (document.querySelector('.dex-button-container')) {
            console.debug('FacebookPageHandler: Dex button already exists');
            return;
        }
        // Find the profile header h1 element that contains the user's name
        var profileHeaderElement = document.querySelector(FACEBOOK_HEADER_SELECTOR);
        console.debug("FacebookPageHandler: Looking for profile header with selector: ".concat(FACEBOOK_HEADER_SELECTOR));
        if (!profileHeaderElement) {
            console.warn('FacebookPageHandler: Profile header element not found, cannot insert Dex button');
            return;
        }
        try {
            // Wait a bit for any dynamic content to load
            setTimeout(function () {
                console.info('FacebookPageHandler: Inserting Dex button directly after h1 element');
                // Insert the Dex button directly after the h1 element
                (0, domUtils_1.insertDexButton)(profileHeaderElement, 'afterend', true, {
                    padding: '8px 14px',
                    fontSize: '13px',
                    mb: '2px',
                    mt: '6px',
                    radius: '6px',
                    width: 'fit-content',
                });
                console.info('FacebookPageHandler: Dex button successfully inserted after h1');
            }, 500); // Small delay to ensure DOM is ready
        }
        catch (error) {
            console.error('FacebookPageHandler: Error inserting Dex button', error);
        }
    };
    return FacebookPageHandler;
}(handler_1.Handler));
exports.FacebookPageHandler = FacebookPageHandler;
