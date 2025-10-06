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
exports.InstagramPageHandler = void 0;
var lodash_es_1 = require("lodash-es");
var domUtils_1 = require("../../shared/domUtils");
var websites_1 = require("../../shared/websites");
var handler_1 = require("./handler");
var mutationObserver_1 = require("../../shared/mutationObserver");
var extension_1 = require("@dex/zod-helpers/schemas/extension");
var INSTAGRAM_SLUG_SELECTOR_1 = 'header section h2';
var INSTAGRAM_SLUG_SELECTOR_2 = 'header section h1';
var INSTAGRAM_PROFILE_PIC_SELECTOR = 'header img';
var InstagramPageHandler = /** @class */ (function (_super) {
    __extends(InstagramPageHandler, _super);
    function InstagramPageHandler() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.callback = (0, lodash_es_1.debounce)(function () {
            var profileData = _this.setProfileData();
            if (!(profileData === null || profileData === void 0 ? void 0 : profileData.slug)) {
                return;
            }
            _this.addDexButtonToProfile();
        }, 100);
        return _this;
    }
    InstagramPageHandler.prototype.detect = function () {
        return (0, websites_1.isInstagramSite)() && !(0, websites_1.isInstagramDMSite)();
    };
    InstagramPageHandler.prototype.run = function () {
        return __awaiter(this, void 0, void 0, function () {
            var targetNode;
            var _a, _b;
            return __generator(this, function (_c) {
                targetNode = document.querySelector('body');
                // Check if the target node exists before creating an observer
                if (targetNode) {
                    // Create an observer instance linked to the callback function
                    this.observer = (_a = this.observer) !== null && _a !== void 0 ? _a : new MutationObserver(this.callback);
                    // Start observing the target node for configured mutations
                    (_b = this.observer) === null || _b === void 0 ? void 0 : _b.observe(targetNode, mutationObserver_1.mutationObserverConfig);
                }
                else {
                    console.log('Target node for mutation observation not found.');
                }
                return [2 /*return*/];
            });
        });
    };
    InstagramPageHandler.prototype.onMessage = function (_msg) { };
    InstagramPageHandler.prototype.onPageChange = function (_url) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this.run();
                return [2 /*return*/];
            });
        });
    };
    InstagramPageHandler.prototype.destroy = function () {
        var _a;
        console.log('InstagramPageHandler destroy');
        (_a = this.observer) === null || _a === void 0 ? void 0 : _a.disconnect();
        return;
    };
    InstagramPageHandler.prototype.setProfileData = function () {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j;
        var slugEl = document.querySelector(INSTAGRAM_SLUG_SELECTOR_1) ||
            document.querySelector(INSTAGRAM_SLUG_SELECTOR_2);
        var imageEl = document.querySelector(INSTAGRAM_PROFILE_PIC_SELECTOR);
        var header = document.querySelector('header');
        var sections = header === null || header === void 0 ? void 0 : header.querySelectorAll('section');
        var sectionWithName = sections === null || sections === void 0 ? void 0 : sections[3];
        var divWithName = (_c = (_b = (_a = sectionWithName === null || sectionWithName === void 0 ? void 0 : sectionWithName.children) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.children) === null || _c === void 0 ? void 0 : _c[0];
        var spanWithTitle = (sectionWithName === null || sectionWithName === void 0 ? void 0 : sectionWithName.querySelector('span._ap3a._aaco._aacu._aacx._aad7._aade')) || ((_f = (_e = (_d = sectionWithName === null || sectionWithName === void 0 ? void 0 : sectionWithName.children) === null || _d === void 0 ? void 0 : _d[0]) === null || _e === void 0 ? void 0 : _e.children) === null || _f === void 0 ? void 0 : _f[2]);
        var instaTitle = spanWithTitle
            ? (_g = spanWithTitle === null || spanWithTitle === void 0 ? void 0 : spanWithTitle.textContent) === null || _g === void 0 ? void 0 : _g.split('\n')[0]
            : '';
        var instaName = divWithName
            ? (_j = (_h = divWithName === null || divWithName === void 0 ? void 0 : divWithName.children) === null || _h === void 0 ? void 0 : _h[0]) === null || _j === void 0 ? void 0 : _j.textContent
            : slugEl === null || slugEl === void 0 ? void 0 : slugEl.textContent;
        var dexObj = {
            source: extension_1.ExtensionContactSource.instagram,
            //! If we set `image_url`, contact's profile picture shows up as blank.
            //! This is because Instagram enforces CSP on images, wherein images cannot be
            //! fetched outside of instagram.com domain.
            image_source: imageEl === null || imageEl === void 0 ? void 0 : imageEl.src,
            title: instaTitle,
            name: instaName,
            slug: slugEl === null || slugEl === void 0 ? void 0 : slugEl.textContent,
        };
        window.rolodexData = dexObj;
        return dexObj;
    };
    InstagramPageHandler.prototype.addDexButtonToProfile = function () {
        var _a, _b, _c;
        var header = document.querySelector('header');
        var sections = header === null || header === void 0 ? void 0 : header.querySelectorAll('section');
        if (!(sections === null || sections === void 0 ? void 0 : sections.length)) {
            console.error('No sections found within header.');
            return;
        }
        var sectionWithName = sections === null || sections === void 0 ? void 0 : sections[3];
        if (!sectionWithName) {
            console.error('Section with name not found.');
            return;
        }
        var divWithThreadsButton = (_c = (_b = (_a = sectionWithName === null || sectionWithName === void 0 ? void 0 : sectionWithName.children) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.children) === null || _c === void 0 ? void 0 : _c[1];
        if (!divWithThreadsButton) {
            console.error('div with Threads button was not found.');
            return;
        }
        (0, domUtils_1.insertDexButton)(divWithThreadsButton, undefined, false, {
            mt: '8px',
            mr: '8px',
        });
    };
    return InstagramPageHandler;
}(handler_1.Handler));
exports.InstagramPageHandler = InstagramPageHandler;
