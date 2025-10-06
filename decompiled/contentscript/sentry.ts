"use strict";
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
exports.initSentry = initSentry;
exports.captureRuntimeErrorIfAny = captureRuntimeErrorIfAny;
exports.wrapAsyncFunctionWithSentry = wrapAsyncFunctionWithSentry;
exports.wrapFunctionWithSentry = wrapFunctionWithSentry;
var browser_1 = require("@sentry/browser");
var browser = require("webextension-polyfill");
function initSentry() {
    (0, browser_1.init)({
        dsn: 'https://a4bfab3486a647ea94cab5580874e008@o303567.ingest.sentry.io/6698508',
        release: process.env.version,
        // Some errors are filtered because they spam Sentry.
        // Sentry bases its price on the amount of events, so for now the decision is to ignore them.
        ignoreErrors: [
            'ResizeObserver loop limit exceeded',
            'Could not establish connection. Receiving end does not exist.',
        ],
        // Prevent crashing with Firefox:
        // - when detecting fetch support
        // - when attempting to wrap native API
        transport: browser_1.makeFetchTransport,
        integrations: [
            // https://docs.sentry.io/platforms/javascript/configuration/integrations/default/#breadcrumbs
            (0, browser_1.breadcrumbsIntegration)({
                dom: false,
                fetch: false,
                xhr: false,
            }),
        ],
    });
}
function captureRuntimeErrorIfAny() {
    var lastError = browser.runtime.lastError;
    if (!lastError) {
        return;
    }
    if (lastError instanceof Error) {
        (0, browser_1.captureException)(lastError);
        return;
    }
    if (lastError instanceof Event) {
        (0, browser_1.captureEvent)(lastError);
        return;
    }
    if (lastError instanceof Object) {
        (0, browser_1.captureMessage)(JSON.stringify(lastError));
        return;
    }
    (0, browser_1.captureMessage)(String(lastError));
}
function wrapAsyncFunctionWithSentry(asyncFunction) {
    var _this = this;
    return (function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
        }
        return __awaiter(_this, void 0, void 0, function () {
            var result, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        captureRuntimeErrorIfAny();
                        return [4 /*yield*/, asyncFunction.apply(void 0, args)];
                    case 1:
                        result = _a.sent();
                        return [2 /*return*/, result];
                    case 2:
                        error_1 = _a.sent();
                        (0, browser_1.captureException)(asError(error_1));
                        throw error_1;
                    case 3: return [2 /*return*/];
                }
            });
        });
    });
}
function wrapFunctionWithSentry(func) {
    return (function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
        }
        try {
            captureRuntimeErrorIfAny();
            return func.apply(void 0, args);
        }
        catch (error) {
            (0, browser_1.captureException)(asError(error));
            throw error;
        }
    });
}
function asError(value) {
    if (value instanceof Error) {
        return value;
    }
    if (value instanceof Object) {
        var error = new Error(JSON.stringify(value));
        return Object.assign(error, value);
    }
    return new Error(String(value));
}
