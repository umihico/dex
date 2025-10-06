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
exports.GmailHandler = void 0;
var InboxSDK = require("@inboxsdk/core");
var extension_1 = require("@dex/zod-helpers/schemas/extension");
var websites_1 = require("../../shared/websites");
var domUtils_1 = require("../../shared/domUtils");
var buttons_1 = require("../../shared/buttons");
var handler_1 = require("./handler");
var INBOX_SDK_APP_ID = 'sdk_dex_extension_1_3c6e76c4f3';
var GmailHandler = /** @class */ (function (_super) {
    __extends(GmailHandler, _super);
    function GmailHandler() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.run = function () { return __awaiter(_this, void 0, void 0, function () {
            var _a, _b;
            var _this = this;
            var _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        _a = this;
                        if (!((_c = this === null || this === void 0 ? void 0 : this.sdk) !== null && _c !== void 0)) return [3 /*break*/, 1];
                        _b = _c;
                        return [3 /*break*/, 3];
                    case 1: return [4 /*yield*/, InboxSDK.load(2, INBOX_SDK_APP_ID)];
                    case 2:
                        _b = (_d.sent());
                        _d.label = 3;
                    case 3:
                        _a.sdk = _b;
                        this.sdk.Conversations.registerMessageViewHandler(function (view) { return __awaiter(_this, void 0, void 0, function () {
                            var messageId, sender, messageBody, emailElement, senderData;
                            var _a;
                            return __generator(this, function (_b) {
                                switch (_b.label) {
                                    case 0: return [4 /*yield*/, view.getMessageIDAsync()];
                                    case 1:
                                        messageId = _b.sent();
                                        sender = view.getSender();
                                        messageBody = document === null || document === void 0 ? void 0 : document.querySelector("div[data-legacy-message-id=\"".concat(messageId, "\"]"));
                                        emailElement = (_a = messageBody === null || messageBody === void 0 ? void 0 : messageBody.querySelector("span[email=\"".concat(sender.emailAddress, "\"]"))) === null || _a === void 0 ? void 0 : _a.parentElement;
                                        if (!emailElement) {
                                            return [2 /*return*/];
                                        }
                                        senderData = this.getSenderData({ sender: sender });
                                        this.insertDexIcon({
                                            messageViewId: messageId,
                                            targetElement: emailElement,
                                            senderData: senderData,
                                        });
                                        this.insertLinkedInButton({
                                            messageView: view,
                                            messageViewId: messageId,
                                            targetElement: emailElement,
                                        });
                                        return [2 /*return*/];
                                }
                            });
                        }); });
                        return [2 /*return*/];
                }
            });
        }); };
        _this.destroy = function () { };
        _this.getSenderData = function (_a) {
            var sender = _a.sender;
            var imageEl = document.querySelector("img[data-hovercard-id='".concat(sender.emailAddress, "']"));
            var imageURL = imageEl === null || imageEl === void 0 ? void 0 : imageEl.src;
            if (imageEl && (imageEl === null || imageEl === void 0 ? void 0 : imageEl.src)) {
                imageURL = imageEl.src.replace('=s80', '=s256');
            }
            return {
                name: sender.name,
                source: extension_1.ExtensionContactSource.gmail,
                email: sender.emailAddress,
                image_url: imageURL,
                image_source: imageURL,
            };
        };
        _this.insertLinkedInButton = function (_a) {
            var messageView = _a.messageView, messageViewId = _a.messageViewId, targetElement = _a.targetElement;
            var existingButton = targetElement === null || targetElement === void 0 ? void 0 : targetElement.querySelector("#".concat(buttons_1.DEX_LINKEDIN_BUTTON_ID));
            if (existingButton) {
                existingButton.remove(); // Remove the existing button
            }
            var button = (0, buttons_1.LinkedInButton)({
                iconSrc: 'https://getdex.com/extension_assets/linkedin_gmail.svg',
                classes: ["dex-linkedin-icon-".concat(messageViewId)],
                buttonCss: "\n      .dex-linkedin-icon {\n        opacity:.8;\n      }\n      .dex-linkedin-icon:hover {\n        opacity:1;\n      }\n      ",
                onclick: function (e) {
                    e.stopPropagation();
                    _this.openLinkedIn({ view: messageView });
                },
            });
            targetElement.appendChild(button);
        };
        _this.insertDexIcon = function (_a) {
            var messageViewId = _a.messageViewId, targetElement = _a.targetElement, senderData = _a.senderData;
            // CSS string that includes hover styles
            var css = "\n    .rolodex-button:hover {\n        background-color: #3B5AC7 !important;\n    }\n    ";
            console.log('insertDexIcon');
            var existingStyle = document.getElementById('rolodex-style');
            if (!existingStyle) {
                var style = document.createElement('style');
                style.id = 'rolodex-style'; // Set an ID for the style element
                style.appendChild(document.createTextNode(css));
                document.getElementsByTagName('head')[0].appendChild(style);
            }
            // Check if the button already exists and don't do anything if it does
            var existingButton = targetElement === null || targetElement === void 0 ? void 0 : targetElement.querySelector("#rolodex-button-".concat(messageViewId));
            if (existingButton) {
                existingButton.remove(); // Remove the existing button
            }
            // Create the button element
            var button = document.createElement('button');
            button.id = "rolodex-button-".concat(messageViewId);
            button.className = 'rolodex-button';
            // Store sender data as data attributes
            button.dataset.name = senderData.name;
            button.dataset.source = senderData.source;
            button.dataset.email = senderData.email;
            if (senderData.image_url)
                button.dataset.imageUrl = senderData.image_url;
            if (senderData.image_source)
                button.dataset.imageSource = senderData.image_source;
            // Add the image to the button
            var img = document.createElement('img');
            img.src = 'https://getdex.com/dex_extension_logo_sq_white.svg'; // Keep original icon URL
            img.alt = 'Dex Icon';
            img.style.width = '18px';
            img.style.height = '18px';
            // Style the button here to match the styling patterns from the newer code
            button.style.fontFamily =
                'system-ui, -apple-system, BlinkMacSystemFont, sans-serif';
            button.style.padding = '5px 8px';
            button.style.fontSize = '12px';
            button.style.backgroundColor = '#4C79FF'; // Keep original background color
            button.style.color = 'white';
            button.style.borderRadius = '6px';
            button.style.display = 'inline-flex';
            button.style.alignItems = 'center';
            button.style.transition = 'all 0.3s ease';
            button.style.cursor = 'pointer';
            button.style.border = 'none';
            button.style.marginLeft = '6px';
            button.style.height = '24px';
            // Append the image to the button
            button.prepend(img);
            button.onclick = function (e) {
                e.stopPropagation();
                var buttonEl = e.currentTarget;
                // Create object with correct type for rolodexDataToURL
                var buttonData = {
                    name: buttonEl.dataset.name || null,
                    source: buttonEl.dataset.source || null,
                    email: buttonEl.dataset.email || null,
                    image_url: buttonEl.dataset.imageUrl || null,
                    image_source: buttonEl.dataset.imageSource || null,
                };
                console.log('Dex button clicked with data', buttonData);
                var url = (0, domUtils_1.rolodexDataToURL)(buttonData);
                console.log('Navigating to:', url);
                window.open(url, '_blank');
            };
            targetElement.appendChild(button);
        };
        _this.openLinkedIn = function (_a) {
            var view = _a.view;
            var sender = view.getSender();
            (0, domUtils_1.handleLinkedInOpen)(sender === null || sender === void 0 ? void 0 : sender.name);
        };
        return _this;
    }
    GmailHandler.prototype.detect = function () {
        var is = (0, websites_1.isGmailSite)();
        if (is) {
            console.log('Gmail detected - Dex');
        }
        return is;
    };
    GmailHandler.prototype.onMessage = function () { };
    return GmailHandler;
}(handler_1.Handler));
exports.GmailHandler = GmailHandler;
