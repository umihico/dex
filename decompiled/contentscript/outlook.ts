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
exports.OutlookPageHandler = void 0;
var lodash_es_1 = require("lodash-es");
var domUtils_1 = require("../../shared/domUtils");
var websites_1 = require("../../shared/websites");
var handler_1 = require("./handler");
var mutationObserver_1 = require("../../shared/mutationObserver");
var buttons_1 = require("../../shared/buttons");
var extension_1 = require("@dex/zod-helpers/schemas/extension");
var OutlookPageHandler = /** @class */ (function (_super) {
    __extends(OutlookPageHandler, _super);
    function OutlookPageHandler() {
        var _this = _super.call(this) || this;
        _this.destroy = function () {
            var _a;
            (_a = _this.observer) === null || _a === void 0 ? void 0 : _a.disconnect();
            return;
        };
        _this.callback = (0, lodash_es_1.debounce)(function () {
            var profileData = _this.setProfileData();
            if (!(profileData === null || profileData === void 0 ? void 0 : profileData.email)) {
                console.error('Email was not found on profile data.');
                return;
            }
            var mailActionsGroup = document.querySelector('div.Jj1JU');
            if (!mailActionsGroup) {
                console.error('Mail actions group section was not found.');
                return;
            }
            if (profileData === null || profileData === void 0 ? void 0 : profileData.name) {
                _this.addLinkedInButton(profileData === null || profileData === void 0 ? void 0 : profileData.name, mailActionsGroup === null || mailActionsGroup === void 0 ? void 0 : mailActionsGroup.firstChild);
            }
            _this.addDexButton(mailActionsGroup === null || mailActionsGroup === void 0 ? void 0 : mailActionsGroup.firstChild);
        }, 100);
        /**
         * getEmailAndNameInfo extracts the name and email from a given node.
         * @param node - The HTML element from which to extract information.
         * @returns An object containing the name and email, which can be null.
         */
        _this.getEmailAndNameInfo = function () {
            var _a, _b, _c;
            var currentUrl = document.baseURI;
            var url = new URL(currentUrl);
            var paths = (_a = url === null || url === void 0 ? void 0 : url.pathname) === null || _a === void 0 ? void 0 : _a.split('/');
            var conversationId = (paths === null || paths === void 0 ? void 0 : paths.length)
                ? decodeURIComponent(paths[(paths === null || paths === void 0 ? void 0 : paths.length) - 1])
                : null;
            if (!conversationId) {
                console.error('Unable to extract conversation id');
                return null;
            }
            var selectedChatTile = document.querySelector("div[data-convid=\"".concat(conversationId, "\"]"));
            if (!selectedChatTile) {
                console.error('Unable to locate current conversation tile');
                return null;
            }
            var senderInfoElement = (_b = selectedChatTile === null || selectedChatTile === void 0 ? void 0 : selectedChatTile.querySelector('div.ESO13.gy2aJ.CYQyC.U2XB8')) === null || _b === void 0 ? void 0 : _b.firstChild;
            var _d = [
                senderInfoElement === null || senderInfoElement === void 0 ? void 0 : senderInfoElement.title,
                (_c = senderInfoElement === null || senderInfoElement === void 0 ? void 0 : senderInfoElement.textContent) === null || _c === void 0 ? void 0 : _c.trim(),
            ], email = _d[0], name = _d[1];
            return { email: email, name: name !== null && name !== void 0 ? name : '' };
        };
        _this.addLinkedInButton = function (name, targetNode) {
            if (document.getElementById(buttons_1.DEX_LINKEDIN_BUTTON_ID)) {
                return;
            }
            var liButton = (0, buttons_1.LinkedInButton)({
                onclick: function () { return (0, domUtils_1.handleLinkedInOpen)(name); },
            });
            liButton.style.marginRight = '8px';
            liButton.style.marginLeft = '8px';
            liButton.style.padding = '6px';
            targetNode === null || targetNode === void 0 ? void 0 : targetNode.insertAdjacentElement('afterbegin', liButton);
        };
        return _this;
    }
    OutlookPageHandler.prototype.detect = function () {
        var is = (0, websites_1.isOutlookSite)();
        if (is) {
            console.info('Detected MSFT Outlook.');
        }
        return is;
    };
    OutlookPageHandler.prototype.run = function () {
        return __awaiter(this, void 0, void 0, function () {
            var targetNode;
            var _a, _b;
            return __generator(this, function (_c) {
                targetNode = document.body;
                if (!targetNode) {
                    return [2 /*return*/];
                }
                this.observer = (_a = this.observer) !== null && _a !== void 0 ? _a : new MutationObserver(this.callback);
                (_b = this.observer) === null || _b === void 0 ? void 0 : _b.observe(targetNode, __assign(__assign({}, mutationObserver_1.mutationObserverConfig), { attributes: false, characterData: false }));
                return [2 /*return*/];
            });
        });
    };
    OutlookPageHandler.prototype.onMessage = function (_msg) { };
    OutlookPageHandler.prototype.setProfileData = function () {
        var userData = this.getEmailAndNameInfo();
        if (!userData || !(userData === null || userData === void 0 ? void 0 : userData.email)) {
            return;
        }
        var dexObj = {
            name: userData === null || userData === void 0 ? void 0 : userData.name,
            source: extension_1.ExtensionContactSource.outlook,
            email: userData === null || userData === void 0 ? void 0 : userData.email,
        };
        window.rolodexData = dexObj;
        return dexObj;
    };
    OutlookPageHandler.prototype.addDexButton = function (targetNode) {
        (0, domUtils_1.insertDexButton)(targetNode, 'afterbegin', false, {
            buttonText: 'Open',
            padding: '6px',
            fontSize: '12px',
            radius: '6px',
            mr: '8px',
        });
    };
    return OutlookPageHandler;
}(handler_1.Handler));
exports.OutlookPageHandler = OutlookPageHandler;
