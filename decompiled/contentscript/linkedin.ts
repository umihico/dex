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
exports.LinkedInPageHandler = void 0;
var websites_1 = require("../../shared/websites");
var handler_1 = require("./handler");
var domUtils_1 = require("../../shared/domUtils");
var buttons_1 = require("../../shared/buttons");
var buttons_2 = require("../../shared/buttons");
var extension_1 = require("@dex/zod-helpers/schemas/extension");
function getLinkedInSlug(pageUrl) {
    if (pageUrl === void 0) { pageUrl = window.location.href; }
    var match = pageUrl.match(/linkedin\.com\/in\/([^/?]+)/);
    return match ? match[1].replace(/\/$/, '') : null;
}
var LinkedInPageHandler = /** @class */ (function (_super) {
    __extends(LinkedInPageHandler, _super);
    function LinkedInPageHandler() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        // Relay messages from the background runtime to the content script
        // This is configured in contentscript.ts
        _this.onMessage = function (_msg) { };
        _this.insertLinkedInSidebar = function () {
            var parentEl = document.querySelector('.scaffold-layout__aside');
            if (parentEl) {
                var rolodexData = _this.scrapeProfileData();
                if (rolodexData.slug) {
                    (0, buttons_2.insertLinkedInSidebarButton)(parentEl, 'afterbegin', true);
                }
            }
        };
        _this.onPageChange = function (_url) { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this.run();
                return [2 /*return*/];
            });
        }); };
        _this.destroy = function () { };
        return _this;
    }
    LinkedInPageHandler.prototype.detect = function () {
        var is = (0, websites_1.isLinkedInSite)();
        if (is) {
            console.log('Linkedin page detected.');
        }
        return is;
    };
    // This is run after the detect() method, as defined in contentscript.ts
    LinkedInPageHandler.prototype.run = function () {
        return __awaiter(this, void 0, void 0, function () {
            var button, profileData;
            return __generator(this, function (_a) {
                button = (0, buttons_1.insertDexFloatingButton)();
                profileData = this.scrapeProfileData();
                this.insertLinkedInSidebar();
                if (!(profileData === null || profileData === void 0 ? void 0 : profileData.slug)) {
                    button && (button === null || button === void 0 ? void 0 : button.remove());
                    console.warn('Slug was not found on profile data.');
                    return [2 /*return*/];
                }
                return [2 /*return*/];
            });
        });
    };
    LinkedInPageHandler.prototype.scrapeProfileData = function () {
        var _a, _b, _c, _d;
        // const titleSelector = '.pv-top-card--list li:nth-child(2)';
        var companySelector = '[aria-label^="Current company:"] > span';
        var educationSelector = '[aria-label^="Education:"] > span';
        var imageURL = '';
        try {
            var imageElementHtml = (_a = document.querySelector('.pv-top-card__photo')) === null || _a === void 0 ? void 0 : _a.outerHTML;
            var imageUrlRegex = /"(https:\/\/.*.licdn.com[^"]*)"/;
            var matchedUrl = imageElementHtml === null || imageElementHtml === void 0 ? void 0 : imageElementHtml.replace(/&quot;/g, '"').match(imageUrlRegex);
            imageURL = (_b = matchedUrl === null || matchedUrl === void 0 ? void 0 : matchedUrl[1].replace(/&amp;/g, '&')) !== null && _b !== void 0 ? _b : '';
        }
        catch (error) {
            console.error('Error when fetching profile image', error);
        }
        // Safely fetch and clean the title
        var titleElement = ((_c = document.querySelector('.artdeco-card .text-body-medium')) === null || _c === void 0 ? void 0 : _c.textContent) ||
            '';
        var cleanedTitle = titleElement.trim().replace(/[\r\n]+/g, ' ');
        var locationElementText = ((_d = document.querySelector('.mt2 div:nth-of-type(2) span.text-body-small')) === null || _d === void 0 ? void 0 : _d.textContent) || '';
        var cleanedLocation = locationElementText.trim().replace(/[\r\n]+/g, ' ');
        var newData = {
            name: (0, domUtils_1.parsePersonName)((0, domUtils_1.getInnerText)(document.getElementsByClassName('t-24')[0])),
            slug: getLinkedInSlug(),
            location: cleanedLocation,
            title: cleanedTitle,
            company: (0, domUtils_1.getInnerText)(document.querySelector(companySelector)),
            education: (0, domUtils_1.getInnerText)(document.querySelector(educationSelector)),
            image_url: imageURL,
            image_source: imageURL,
            source: extension_1.ExtensionContactSource.linkedin,
        };
        console.log(newData);
        window.rolodexData = newData;
        return newData;
    };
    return LinkedInPageHandler;
}(handler_1.Handler));
exports.LinkedInPageHandler = LinkedInPageHandler;
