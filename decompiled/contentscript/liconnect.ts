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
exports.LinkedInConnectHandler = void 0;
var websites_1 = require("../../shared/websites");
var handler_1 = require("./handler");
// This class would handle getCookies request from the clients (webapp).
// TODO: Would it make sense to rename this class to something like DexCookiesHandler.
var LinkedInConnectHandler = /** @class */ (function (_super) {
    __extends(LinkedInConnectHandler, _super);
    function LinkedInConnectHandler() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        // Relay messages from the background runtime to the content script
        // This is configured in contentscript.ts
        _this.onMessage = function (msg) {
            if (msg.cookies) {
                _this._onMessageCookies(msg.cookies.websiteName, msg.cookies.cookies);
            }
        };
        _this.contentScriptEventListener = function (event) { return __awaiter(_this, void 0, void 0, function () {
            var requestedWebsiteName;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        // We only accept messages from ourselves
                        if (event.source !== window) {
                            console.warn('Cannot accept messages from sources other then window.');
                            return [2 /*return*/];
                        }
                        if (!(event.data.type === 'getCookies')) return [3 /*break*/, 2];
                        requestedWebsiteName = event.data.websiteName;
                        if (!requestedWebsiteName) {
                            console.error('A websiteName was not passed for retrieving cookies.');
                            return [2 /*return*/];
                        }
                        return [4 /*yield*/, this.sendMessage({
                                getCookies: {
                                    websiteName: requestedWebsiteName,
                                },
                            })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                    case 2:
                        if (!(event.data.type === 'getLinkedInCookies')) return [3 /*break*/, 4];
                        return [4 /*yield*/, this.sendMessage({
                                getCookies: {
                                    websiteName: 'LinkedIn',
                                },
                            })];
                    case 3:
                        _a.sent();
                        return [2 /*return*/];
                    case 4:
                        if (!(event.data.type === 'getFacebookCookies')) return [3 /*break*/, 6];
                        return [4 /*yield*/, this.sendMessage({
                                getCookies: {
                                    websiteName: 'Facebook',
                                },
                            })];
                    case 5:
                        _a.sent();
                        return [2 /*return*/];
                    case 6:
                        if (!(event.data.type === 'getInstagramCookies')) return [3 /*break*/, 8];
                        return [4 /*yield*/, this.sendMessage({
                                getCookies: {
                                    websiteName: 'Instagram',
                                },
                            })];
                    case 7:
                        _a.sent();
                        return [2 /*return*/];
                    case 8: return [2 /*return*/];
                }
            });
        }); };
        // Helper method to relay data from the background script to the actual window using window.postMessage
        _this._onMessageCookies = function (websiteName, cookies) {
            window.postMessage(
            // Here we pass back cookies in an array to maintain backward compatibility.
            { type: 'cookies', cookies: { websiteName: websiteName, cookies: [cookies] } }, '*');
        };
        return _this;
    }
    LinkedInConnectHandler.prototype.detect = function () {
        var is = (0, websites_1.isDexSite)();
        return is;
    };
    // This is run after the detect() method, as defined in contentscript.ts
    LinkedInConnectHandler.prototype.run = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                // Listen to cotnent script messages from the page itself
                window.removeEventListener('message', this.contentScriptEventListener);
                window.addEventListener('message', this.contentScriptEventListener);
                return [2 /*return*/];
            });
        });
    };
    LinkedInConnectHandler.prototype.destroy = function () {
        window.removeEventListener('message', this.contentScriptEventListener);
        return;
    };
    return LinkedInConnectHandler;
}(handler_1.Handler));
exports.LinkedInConnectHandler = LinkedInConnectHandler;
