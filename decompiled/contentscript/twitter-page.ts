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
exports.TwitterPageHandler = void 0;
var lodash_es_1 = require("lodash-es");
var websites_1 = require("../../shared/websites");
var mutationObserver_1 = require("../../shared/mutationObserver");
var handler_1 = require("./handler");
var domUtils_1 = require("../../shared/domUtils");
var extension_1 = require("@dex/zod-helpers/schemas/extension");
var TwitterPageHandler = /** @class */ (function (_super) {
    __extends(TwitterPageHandler, _super);
    function TwitterPageHandler() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.onPageChange = function () { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this.run();
                return [2 /*return*/];
            });
        }); };
        _this.callback = (0, lodash_es_1.debounce)(function () {
            var profileData = _this.setProfileData();
            if (!(profileData === null || profileData === void 0 ? void 0 : profileData.slug)) {
                return;
            }
            // Here we do not need to check if the button exists, that check
            // is already being performed in `insertDexButton`.
            _this.addDexButton();
        }, 100);
        _this.setProfileData = function () {
            var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
            var userNameEl = document.querySelector('div[data-testid="UserName"]');
            var divWithUsernameAndSlug = (_c = (_b = (_a = userNameEl === null || userNameEl === void 0 ? void 0 : userNameEl.children) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.children) === null || _c === void 0 ? void 0 : _c[0];
            var profileName = (_g = (_f = (_e = (_d = divWithUsernameAndSlug === null || divWithUsernameAndSlug === void 0 ? void 0 : divWithUsernameAndSlug.children) === null || _d === void 0 ? void 0 : _d[0]) === null || _e === void 0 ? void 0 : _e.children) === null || _f === void 0 ? void 0 : _f[0]) === null || _g === void 0 ? void 0 : _g.textContent;
            // Find the username by looking for the element containing text that starts with @
            var slug = '';
            var usernameElements = userNameEl === null || userNameEl === void 0 ? void 0 : userNameEl.querySelectorAll('div[dir="ltr"]');
            if (usernameElements) {
                for (var i = 0; i < usernameElements.length; i++) {
                    var text = usernameElements[i].textContent || '';
                    if (text.startsWith('@')) {
                        slug = text.substring(1); // Remove the @ symbol
                        break;
                    }
                }
            }
            var imageContainer = document.querySelector("div[data-testid=\"UserAvatar-Container-".concat(slug, "\"]"));
            var dexObj = {
                name: profileName,
                source: extension_1.ExtensionContactSource.twitter,
                slug: slug,
                image_source: (_h = imageContainer === null || imageContainer === void 0 ? void 0 : imageContainer.querySelector('img')) === null || _h === void 0 ? void 0 : _h.src,
                image_url: (_j = imageContainer === null || imageContainer === void 0 ? void 0 : imageContainer.querySelector('img')) === null || _j === void 0 ? void 0 : _j.src,
            };
            var descEls = document.querySelectorAll('div[data-testid=UserDescription]');
            if (descEls.length > 0) {
                dexObj.title = (_l = (_k = descEls[0]) === null || _k === void 0 ? void 0 : _k.textContent) === null || _l === void 0 ? void 0 : _l.replace('\n', ' ');
            }
            var locationEl = document.querySelector('span[data-testid=UserLocation]');
            if (locationEl) {
                dexObj.location = locationEl === null || locationEl === void 0 ? void 0 : locationEl.textContent;
            }
            window.rolodexData = dexObj;
            return dexObj;
        };
        _this.addDexButton = function () {
            var _a, _b, _c;
            var sidebar = document.querySelector("[data-testid='sidebarColumn']");
            if (!sidebar) {
                console.error('Sidebar was not found.');
                return;
            }
            var trendingDiv = sidebar.querySelector('div[aria-label="Trending"]');
            if (!trendingDiv) {
                console.error("div[aria-label='Trending'] was not found.");
                return;
            }
            var targetDiv = (_c = (_b = (_a = trendingDiv === null || trendingDiv === void 0 ? void 0 : trendingDiv.children) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.children) === null || _c === void 0 ? void 0 : _c[2];
            if (!targetDiv) {
                console.error('targetDiv was not found.');
                return;
            }
            (0, domUtils_1.insertDexButton)(targetDiv, 'afterend', true, {
                radius: '20px',
                padding: '12px 16px',
                mb: '16px',
                fontSize: '14px',
            });
        };
        return _this;
    }
    TwitterPageHandler.prototype.detect = function () {
        var is = (0, websites_1.isTwitterSite)();
        if (is) {
            console.info('Twitter page was detected.');
        }
        return is;
    };
    TwitterPageHandler.prototype.run = function () {
        return __awaiter(this, void 0, void 0, function () {
            var targetNode;
            var _a;
            return __generator(this, function (_b) {
                targetNode = document.querySelector('#react-root');
                if (!targetNode) {
                    console.error('Target node was not found.');
                    return [2 /*return*/];
                }
                this.observer = (_a = this.observer) !== null && _a !== void 0 ? _a : new MutationObserver(this.callback);
                this.observer.observe(targetNode, mutationObserver_1.mutationObserverConfig);
                return [2 /*return*/];
            });
        });
    };
    TwitterPageHandler.prototype.onMessage = function (_msg) { };
    TwitterPageHandler.prototype.destroy = function () {
        var _a;
        (_a = this.observer) === null || _a === void 0 ? void 0 : _a.disconnect();
    };
    return TwitterPageHandler;
}(handler_1.Handler));
exports.TwitterPageHandler = TwitterPageHandler;
