"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// import "./contentscript.sass"
var browser = require("webextension-polyfill");
var sentry_1 = require("../shared/sentry");
var websites_1 = require("../shared/websites");
var handlers_1 = require("./handlers");
(0, sentry_1.initSentry)();
var runtimeMessagesListener = function (detectedHandlers) {
    var backgroundListener = function (msg) {
        if (msg.restart) {
            browser.runtime.onMessage.removeListener(backgroundListener);
            for (var _i = 0, detectedHandlers_1 = detectedHandlers; _i < detectedHandlers_1.length; _i++) {
                var handler = detectedHandlers_1[_i];
                handler.destroy();
            }
            return main();
        }
        else {
            for (var _a = 0, detectedHandlers_2 = detectedHandlers; _a < detectedHandlers_2.length; _a++) {
                var handler = detectedHandlers_2[_a];
                (0, sentry_1.wrapFunctionWithSentry)(handler.onMessage)(msg);
            }
        }
    };
    browser.runtime.onMessage.addListener(backgroundListener);
};
var main = function () {
    if ((0, websites_1.isDexSite)()) {
        console.log('Dex site content script running');
        // This is used by the webapp to perform checks.
        document.body.setAttribute('data-dex-extension-installed', 'true');
        document.body.setAttribute('data-dex-extension', process.env.version || '');
        window.localStorage.setItem('data-dex-extension', process.env.version || '');
    }
    var detectedHandlers = [];
    for (var _i = 0, handlers_2 = handlers_1.handlers; _i < handlers_2.length; _i++) {
        var handler = handlers_2[_i];
        var h = new handler();
        if (h.detect()) {
            detectedHandlers.push(h);
        }
    }
    runtimeMessagesListener(detectedHandlers);
    for (var _a = 0, detectedHandlers_3 = detectedHandlers; _a < detectedHandlers_3.length; _a++) {
        var handler = detectedHandlers_3[_a];
        handler.destroy();
        handler.run().catch(function (e) { return console.error(e); });
    }
};
var onPageChangeContentScriptHandler = function (newUrl) {
    console.log('Dex Extension: onpagechange', newUrl);
    var detectedHandlers = [];
    for (var _i = 0, handlers_3 = handlers_1.handlers; _i < handlers_3.length; _i++) {
        var handler = handlers_3[_i];
        var h = new handler();
        if (h.detect()) {
            detectedHandlers.push(h);
        }
    }
    for (var _a = 0, detectedHandlers_4 = detectedHandlers; _a < detectedHandlers_4.length; _a++) {
        var handler = detectedHandlers_4[_a];
        try {
            (0, sentry_1.wrapFunctionWithSentry)(handler.onPageChange)(newUrl);
        }
        catch (e) {
            console.error('onPageChange: Dex extension error', e);
        }
    }
};
/* Listen for messages FROM the background script */
function startBackgroundListeners() {
    browser.runtime.onMessage.addListener(function (data) {
        // console.log("content script received message", data);
        if (data.type === 'urlChanged') {
            onPageChangeContentScriptHandler(window.location.href);
        }
        if (data.type === 'cookies') {
            // Pass along the background message cookies to the page window
            // Of form {type: cookies, cookies: {websiteName: xx, cookies: []}}}}
            window.postMessage(data, '*');
        }
        return Promise.resolve();
    });
}
main();
startBackgroundListeners();
