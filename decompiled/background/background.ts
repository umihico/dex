"use strict";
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
var browser = require("webextension-polyfill");
// https://github.com/InboxSDK/hello-world/issues/10
require("@inboxsdk/core/background.js");
var sentry_1 = require("../shared/sentry");
var websites_1 = require("../shared/websites");
(0, sentry_1.initSentry)();
var isChrome = function () {
    return location.protocol.indexOf('chrome') !== -1;
};
// Only global here.
// Used to keep track of callback functions for changed cookie listeners
// and store found cookies while watching for the changes.
var cookieChangedListeners = {};
var getListenerKey = function (websiteName, tab, senderTab) {
    return "".concat(websiteName, "_").concat(tab.id, "_").concat(senderTab.id);
};
// Function to be used to send message instead of browser.tabs.sendMessage()
var sendMessage = function (tabId, msg) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: 
            // tslint:disable-next-line:ban
            return [4 /*yield*/, browser.tabs.sendMessage(tabId, msg)];
            case 1:
                // tslint:disable-next-line:ban
                _a.sent();
                return [2 /*return*/];
        }
    });
}); };
// Function to be used to send notifications instead of browser.notifications.create()
var sendNotification = function (title, message) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        // tslint:disable-next-line:ban
        return [2 /*return*/, browser.notifications.create({
                type: 'basic',
                message: message,
                title: title,
                iconUrl: 'assets/dex-icon.png',
            })];
    });
}); };
// Here we attach an a listener to each tab url change to (re)start the extension if the domain matches
// the list of domains where we want the extension to run content scripts.
browser.tabs.onUpdated.addListener((0, sentry_1.wrapAsyncFunctionWithSentry)(function (id, changeInfo, tab) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (!(tab.url &&
                    websites_1.extensionWebsiteDomains.some(function (v) { return tab.url.includes(v); }) &&
                    changeInfo.status === 'complete')) return [3 /*break*/, 2];
                return [4 /*yield*/, sendMessage(id, { restart: true })];
            case 1:
                _a.sent();
                _a.label = 2;
            case 2: return [2 /*return*/];
        }
    });
}); }));
// At the extension installation or update (or browser update) we reload/restart on each tab matching the list
// of domains where we want the extension to run content scripts
browser.runtime.onInstalled.addListener((0, sentry_1.wrapAsyncFunctionWithSentry)(function () { return __awaiter(void 0, void 0, void 0, function () {
    var tabs, _i, tabs_1, t;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, browser.tabs.query({
                    url: websites_1.extensionWebsiteDomains.map(function (url) { return "*://*.".concat(url, "/*"); }),
                })];
            case 1:
                tabs = _a.sent();
                _i = 0, tabs_1 = tabs;
                _a.label = 2;
            case 2:
                if (!(_i < tabs_1.length)) return [3 /*break*/, 7];
                t = tabs_1[_i];
                if (!t.id) return [3 /*break*/, 6];
                if (!isChrome()) return [3 /*break*/, 4];
                // Google chrome does not (re)install content scripts so we need to do a full reload of the tab
                return [4 /*yield*/, browser.tabs.reload(t.id)];
            case 3:
                // Google chrome does not (re)install content scripts so we need to do a full reload of the tab
                _a.sent();
                return [3 /*break*/, 6];
            case 4: 
            // Firefox (re)installs content scripts directly so we just need to send the "restart" message
            return [4 /*yield*/, sendMessage(t.id, { restart: true })];
            case 5:
                // Firefox (re)installs content scripts directly so we just need to send the "restart" message
                _a.sent();
                _a.label = 6;
            case 6:
                _i++;
                return [3 /*break*/, 2];
            case 7: return [2 /*return*/];
        }
    });
}); }));
// Here we receive messages from the content scripts
browser.runtime.onMessage.addListener((0, sentry_1.wrapAsyncFunctionWithSentry)(function (msg, sender) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                console.log('Background script received message: ', msg, ' from: ', sender);
                if (!(msg.newTab && sender.tab)) return [3 /*break*/, 2];
                return [4 /*yield*/, newTab(msg.newTab.websiteName, msg.newTab.url, sender.tab)];
            case 1:
                _a.sent();
                return [3 /*break*/, 12];
            case 2:
                if (!(msg.getCookies && sender.tab)) return [3 /*break*/, 4];
                return [4 /*yield*/, getCookies(msg.getCookies.websiteName, sender.tab)];
            case 3:
                _a.sent();
                return [3 /*break*/, 12];
            case 4:
                if (!msg.notif) return [3 /*break*/, 6];
                return [4 /*yield*/, sendNotification(msg.notif.title || 'Dana', msg.notif.message)];
            case 5:
                _a.sent();
                return [3 /*break*/, 12];
            case 6:
                if (!(msg.restartMe && sender.tab && sender.tab.id)) return [3 /*break*/, 8];
                return [4 /*yield*/, sendMessage(sender.tab.id, { restart: true })];
            case 7:
                _a.sent();
                return [3 /*break*/, 12];
            case 8:
                if (!msg.setUserData) return [3 /*break*/, 10];
                return [4 /*yield*/, browser.storage.sync.set(msg === null || msg === void 0 ? void 0 : msg.setUserData)];
            case 9:
                _a.sent();
                return [3 /*break*/, 12];
            case 10:
                if (!msg.assistantCompletion) return [3 /*break*/, 12];
                return [4 /*yield*/, handlerAssistantCompletionRequest(msg)];
            case 11:
                _a.sent();
                _a.label = 12;
            case 12: return [2 /*return*/];
        }
    });
}); }));
/**
 * Retrieves cookies for a specific website and sends them to the content script
 * @param websiteName - The name of the website to get cookies for
 * @param senderTab - The tab that sent the request
 */
var getCookies = function (websiteName, senderTab) { return __awaiter(void 0, void 0, void 0, function () {
    var cookiesList, allBrowserCookies, relevantDomains, matchingCookies;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (!senderTab.id)
                    return [2 /*return*/];
                cookiesList = (_a = (0, websites_1.getWebsiteFromName)(websiteName)) === null || _a === void 0 ? void 0 : _a.cookies;
                if (!cookiesList)
                    return [2 /*return*/];
                return [4 /*yield*/, browser.cookies.getAll({})];
            case 1:
                allBrowserCookies = _b.sent();
                relevantDomains = cookiesList.map(function (cookie) { return cookie.domain; });
                matchingCookies = allBrowserCookies.filter(function (browserCookie) {
                    return relevantDomains.includes(browserCookie.domain);
                });
                // console.log("matching cookies", matchingCookies);
                // 4. Send results back to content script
                // Note: Content script will handle cases where cookies are empty/null/undefined
                return [4 /*yield*/, sendMessage(senderTab.id, {
                        cookies: {
                            websiteName: websiteName,
                            cookies: matchingCookies,
                        },
                    })];
            case 2:
                // console.log("matching cookies", matchingCookies);
                // 4. Send results back to content script
                // Note: Content script will handle cases where cookies are empty/null/undefined
                _b.sent();
                return [2 /*return*/];
        }
    });
}); };
var newTab = function (websiteName, url, senderTab) { return __awaiter(void 0, void 0, void 0, function () {
    var tab, listenerKey;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, browser.tabs.create({})];
            case 1:
                tab = _a.sent();
                return [4 /*yield*/, browser.tabs.update(tab.id, { url: url })];
            case 2:
                _a.sent();
                listenerKey = getListenerKey(websiteName, tab, senderTab);
                cookieChangedListeners[listenerKey] = {
                    matching: [],
                    fn: function (changeInfo) { return cookieChanged(changeInfo, websiteName, tab, senderTab); },
                };
                browser.cookies.onChanged.addListener((0, sentry_1.wrapAsyncFunctionWithSentry)(cookieChangedListeners[listenerKey].fn));
                return [2 /*return*/];
        }
    });
}); };
var cookieChanged = function (changeInfo, websiteName, tab, senderTab) { return __awaiter(void 0, void 0, void 0, function () {
    var listenerKey, cookiesList, matchingCookie, matchingCookies;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (changeInfo.removed === true) {
                    return [2 /*return*/];
                }
                listenerKey = getListenerKey(websiteName, tab, senderTab);
                cookiesList = (_a = (0, websites_1.getWebsiteFromName)(websiteName)) === null || _a === void 0 ? void 0 : _a.cookies;
                if (!(cookiesList && senderTab.id)) return [3 /*break*/, 5];
                matchingCookie = cookiesList.filter(function (cookie) {
                    return changeInfo.cookie.name === "".concat(cookie.name) &&
                        changeInfo.cookie.domain === cookie.domain;
                });
                if (!(matchingCookie.length > 0)) return [3 /*break*/, 5];
                // One cookie we want has been found
                cookieChangedListeners[listenerKey].matching.push(changeInfo.cookie);
                if (!(cookiesList.length ===
                    cookieChangedListeners[listenerKey].matching.length)) return [3 /*break*/, 5];
                // All wanted cookies for this website have been found
                browser.cookies.onChanged.removeListener(cookieChangedListeners[listenerKey].fn);
                matchingCookies = cookiesList.map(function (cookie) {
                    return cookieChangedListeners[listenerKey].matching.filter(function (c) { return c.name === cookie.name; })[0];
                });
                delete cookieChangedListeners[listenerKey];
                if (!tab.id) return [3 /*break*/, 2];
                // We delete the 'login' tab
                return [4 /*yield*/, browser.tabs.remove(tab.id)];
            case 1:
                // We delete the 'login' tab
                _b.sent();
                _b.label = 2;
            case 2: 
            // We focus on the Phantombuster tab
            return [4 /*yield*/, browser.tabs.highlight({ tabs: senderTab.index })];
            case 3:
                // We focus on the Phantombuster tab
                _b.sent();
                return [4 /*yield*/, sendMessage(senderTab.id, {
                        cookies: {
                            websiteName: websiteName,
                            cookies: matchingCookies,
                        },
                    })];
            case 4:
                _b.sent();
                _b.label = 5;
            case 5: return [2 /*return*/];
        }
    });
}); };
// opens Dana in a new tab when clicking on the extension icon
(function registerClickOnExtensionIcon() {
    var _this = this;
    var _action = isChrome() ? browser.action : browser.browserAction;
    _action.onClicked.addListener((0, sentry_1.wrapAsyncFunctionWithSentry)(function (_tab) { return __awaiter(_this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, browser.tabs.create({ url: 'https://getdex.com/appv3' })];
                case 1:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    }); }));
})();
function handleInstalled(details) {
    // Only show this link for new installs
    var isDevelopmentMode = process.env.NODE_ENV === 'development';
    // Other possible params are update, browser_update, shared_module_update
    if (details.reason === 'install') {
        browser.tabs.create({
            url: isDevelopmentMode
                ? 'http://localhost:3000/onboarding/extensioninstalled/'
                : 'https://getdex.com/appv3/onboarding/extensioninstalled/',
        });
    }
}
browser.runtime.onInstalled.addListener(handleInstalled);
// Send to content script when a tab has changed
browser.tabs.onUpdated.addListener(function (tabId, changeInfo) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (!changeInfo.url) return [3 /*break*/, 2];
                return [4 /*yield*/, sendMessage(tabId, {
                        type: 'urlChanged',
                        pageUrl: changeInfo.url,
                    })];
            case 1:
                _a.sent();
                _a.label = 2;
            case 2: return [2 /*return*/];
        }
    });
}); });
var generateAssistMessage = function (prompt, userName) { return __awaiter(void 0, void 0, void 0, function () {
    var isDevelopmentMode, endpoint, api, res, json;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                isDevelopmentMode = process.env.NODE_ENV === 'development';
                endpoint = "v1/assist/linkedin-message";
                api = isDevelopmentMode
                    ? "http://localhost:4000/".concat(endpoint)
                    : "https://api.prod.getdex.com/".concat(endpoint);
                return [4 /*yield*/, fetch(api, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(__assign({ promptString: prompt }, (userName ? { userName: userName } : {}))),
                    })];
            case 1:
                res = _a.sent();
                return [4 /*yield*/, (res === null || res === void 0 ? void 0 : res.json())];
            case 2:
                json = _a.sent();
                if (json === null || json === void 0 ? void 0 : json.error) {
                    return [2 /*return*/, { error: json === null || json === void 0 ? void 0 : json.error }];
                }
                return [2 /*return*/, { text: json === null || json === void 0 ? void 0 : json.data }];
        }
    });
}); };
var handlerAssistantCompletionRequest = function (request) { return __awaiter(void 0, void 0, void 0, function () {
    var data, generatedMessage;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                data = request === null || request === void 0 ? void 0 : request.assistantCompletion;
                if (!(data === null || data === void 0 ? void 0 : data.prompt)) {
                    console.error('An empty prompt was receieved, cannot generate message with a prompt.');
                    return [2 /*return*/];
                }
                return [4 /*yield*/, generateAssistMessage(data === null || data === void 0 ? void 0 : data.prompt, data === null || data === void 0 ? void 0 : data.userName)];
            case 1:
                generatedMessage = _a.sent();
                browser.tabs.query({ active: true, currentWindow: true }).then(function (tabs) {
                    if (tabs[0].id) {
                        browser.tabs.sendMessage(tabs[0].id, { generate: generatedMessage });
                    }
                });
                return [2 /*return*/];
        }
    });
}); };
