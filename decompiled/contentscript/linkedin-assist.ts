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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LinkedInAssistHandler = void 0;
var lodash_es_1 = require("lodash-es");
var websites_1 = require("../../shared/websites");
var handler_1 = require("./handler");
var buttons_1 = require("../../shared/buttons");
var browser = require("webextension-polyfill");
var LinkedInAssistHandler = /** @class */ (function (_super) {
    __extends(LinkedInAssistHandler, _super);
    function LinkedInAssistHandler() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.run = function () { return __awaiter(_this, void 0, void 0, function () {
            var targetNode, userData;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        targetNode = document.body;
                        if (!targetNode) {
                            console.error('[LinkedInAssistHandler] [Error] - targetNode was not found.');
                            return [2 /*return*/];
                        }
                        return [4 /*yield*/, browser.storage.sync.get('userData')];
                    case 1:
                        userData = (_c.sent()).userData;
                        this.userData = userData !== null && userData !== void 0 ? userData : null;
                        this.observer = (_a = this.observer) !== null && _a !== void 0 ? _a : new MutationObserver(this.callback);
                        (_b = this.observer) === null || _b === void 0 ? void 0 : _b.observe(targetNode, {
                            childList: true,
                            subtree: true,
                            attributes: false,
                        });
                        document.body.addEventListener('click', this.handleButtonState);
                        return [2 /*return*/];
                }
            });
        }); };
        _this.destroy = function () {
            var _a;
            document.body.removeEventListener('click', _this.handleButtonState);
            (_a = _this.observer) === null || _a === void 0 ? void 0 : _a.disconnect();
        };
        _this.onMessage = function (msg) {
            _this.handleGeneratedMessage(msg);
        };
        _this.callback = (0, lodash_es_1.debounce)(function () { return __awaiter(_this, void 0, void 0, function () {
            var messageOverlayFormActions;
            var _this = this;
            return __generator(this, function (_a) {
                messageOverlayFormActions = document.querySelector('div.msg-form__right-actions');
                if (!messageOverlayFormActions) {
                    console.warn('Message overlay form actions was not found.');
                    return [2 /*return*/];
                }
                (0, buttons_1.createAssistButton)(messageOverlayFormActions, {
                    onclick: function () { return __awaiter(_this, void 0, void 0, function () {
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0: return [4 /*yield*/, this.generateMessage()];
                                case 1:
                                    _a.sent();
                                    return [2 /*return*/];
                            }
                        });
                    }); },
                });
                return [2 /*return*/];
            });
        }); }, 500);
        _this.generateMessage = function () { return __awaiter(_this, void 0, void 0, function () {
            var prompt, userFullName;
            var _a, _b;
            return __generator(this, function (_c) {
                prompt = this.generatePromptUsingMessages();
                if (!prompt) {
                    return [2 /*return*/];
                }
                if (this.lastActiveElement) {
                    (_a = this.lastActiveElement) === null || _a === void 0 ? void 0 : _a.focus();
                }
                this.setButtonState('loading');
                userFullName = (_b = this.userData) === null || _b === void 0 ? void 0 : _b.userFullName;
                this.sendMessage({
                    assistantCompletion: { prompt: prompt, userName: userFullName },
                });
                return [2 /*return*/];
            });
        }); };
        _this.handleGeneratedMessage = function (msg) {
            var _a, _b, _c, _d, _e, _f, _g;
            if (!(msg === null || msg === void 0 ? void 0 : msg.generate)) {
                return;
            }
            if ((_a = msg === null || msg === void 0 ? void 0 : msg.generate) === null || _a === void 0 ? void 0 : _a.error) {
                _this.setButtonState('error', (_c = (_b = msg === null || msg === void 0 ? void 0 : msg.generate) === null || _b === void 0 ? void 0 : _b.error) === null || _c === void 0 ? void 0 : _c.message);
                return;
            }
            if ((_e = (_d = msg === null || msg === void 0 ? void 0 : msg.generate) === null || _d === void 0 ? void 0 : _d.text) === null || _e === void 0 ? void 0 : _e.message) {
                _this.fillMessageInput((_g = (_f = msg === null || msg === void 0 ? void 0 : msg.generate) === null || _f === void 0 ? void 0 : _f.text) === null || _g === void 0 ? void 0 : _g.message);
                _this.setButtonState('loaded');
                return;
            }
        };
        _this.fillMessageInput = function (text) {
            var _a;
            if (!_this.lastActiveElement) {
                return;
            }
            var messagesHtml = (_a = text === null || text === void 0 ? void 0 : text.split('\n')) === null || _a === void 0 ? void 0 : _a.map(function (t) { return "<p>".concat(t, "</p>"); }).join('');
            _this.lastActiveElement.innerHTML = messagesHtml;
            _this.lastActiveElement.dispatchEvent(new Event('input', { bubbles: true }));
        };
        _this.generatePromptUsingMessages = function () {
            var _a, _b, _c;
            var activeContainer = _this.getActiveMessageContainer();
            if (!activeContainer) {
                return;
            }
            var userFullName = (_a = _this.userData) === null || _a === void 0 ? void 0 : _a.userFullName;
            var messagesListItems = activeContainer === null || activeContainer === void 0 ? void 0 : activeContainer.querySelectorAll('li.msg-s-message-list__event');
            if (!(messagesListItems === null || messagesListItems === void 0 ? void 0 : messagesListItems.length)) {
                // Start a new conversation when it's a new conversation.
                var recipientCard = document.querySelector('div.msg-s-profile-card.msg-s-profile-card-one-to-one');
                if (!recipientCard) {
                    // This can occur if it's a group chat.
                    return;
                }
                var recipientName = (_c = (_b = recipientCard === null || recipientCard === void 0 ? void 0 : recipientCard.querySelector('a.profile-card-one-to-one__profile-link')) === null || _b === void 0 ? void 0 : _b.textContent) === null || _c === void 0 ? void 0 : _c.trim();
                if (!recipientName) {
                    return;
                }
                return __spreadArray([
                    "Start a conversation with ".concat(recipientName, ".")
                ], (userFullName ? ["You are ".concat(userFullName)] : []), true).join(' ');
            }
            var messages = [];
            messagesListItems === null || messagesListItems === void 0 ? void 0 : messagesListItems.forEach(function (item) {
                var _a, _b, _c, _d;
                var messageEl = item === null || item === void 0 ? void 0 : item.querySelector('p.msg-s-event-listitem__body');
                if ((_a = messageEl === null || messageEl === void 0 ? void 0 : messageEl.classList) === null || _a === void 0 ? void 0 : _a.contains('msg-s-event-listitem__body--recalled')) {
                    // Noop if the message deleted.
                    return;
                }
                var sender = (_d = (_c = (_b = item === null || item === void 0 ? void 0 : item.querySelector('span.msg-s-message-group__profile-link.msg-s-message-group__name')) === null || _b === void 0 ? void 0 : _b.textContent) === null || _c === void 0 ? void 0 : _c.replace('\n', '')) === null || _d === void 0 ? void 0 : _d.trim();
                var message = messageEl === null || messageEl === void 0 ? void 0 : messageEl.textContent;
                if (sender) {
                    messages.push("".concat(sender, " wrote: ").concat(message));
                }
                else {
                    messages.push(message !== null && message !== void 0 ? message : '');
                }
            });
            return __spreadArray([
                "".concat(messages.filter(Boolean).join('\n'), ".\nContinue the conversation")
            ], (userFullName ? ["(you are ".concat(userFullName, ")")] : []), true).join(' ');
        };
        _this.handleButtonState = function (e) {
            var _a;
            if (((_a = e === null || e === void 0 ? void 0 : e.target) === null || _a === void 0 ? void 0 : _a.id) === 'generate-button') {
                return;
            }
            var editableElements = document.querySelectorAll('div[contenteditable=true]');
            if (!(editableElements === null || editableElements === void 0 ? void 0 : editableElements.length)) {
                return;
            }
            var activeMessageContainer = _this.getActiveMessageContainer();
            if (!activeMessageContainer) {
                return;
            }
            editableElements === null || editableElements === void 0 ? void 0 : editableElements.forEach(function (element) {
                if (element === null || element === void 0 ? void 0 : element.contains(e === null || e === void 0 ? void 0 : e.target)) {
                    var button = activeMessageContainer === null || activeMessageContainer === void 0 ? void 0 : activeMessageContainer.querySelector('button.generate-button');
                    if (!button) {
                        console.error('Assist button was not found.');
                        return;
                    }
                    button.disabled = false;
                    button.classList.add('active');
                    _this.lastActiveElement = element;
                    _this.activeButton = button;
                }
            });
        };
        _this.setButtonState = function (state, error) {
            if (!_this.activeButton) {
                return;
            }
            if (state === 'loading') {
                _this.activeButton.innerHTML = "<div class='spinner'></div>";
                _this.activeButton.classList.remove('generate-button-error');
                _this.activeButton.classList.add('generate-button-loading');
                return;
            }
            if (state === 'loaded') {
                _this.activeButton.classList.remove('generate-button-loading');
                _this.activeButton.classList.remove('generate-button-error');
                // Add image inside button
                var img = document.createElement('img');
                img.src = 'https://getdex.com/dex_extension_logo_sq_white.svg';
                img.style.pointerEvents = 'none';
                img.style.marginRight = '4px';
                _this.activeButton.innerHTML = buttons_1.LINKEDIN_ASSIST_BUTTON_TEXT;
                _this.activeButton.insertBefore(img, _this.activeButton.firstChild);
                return;
            }
            if (state === 'error') {
                _this.activeButton.innerHTML = "<p>".concat(error, "</p>");
                // Remove all classes
                _this.activeButton.classList.remove('generate-button-loading');
                // Add error class to button
                _this.activeButton.classList.add('generate-button-error');
                return;
            }
        };
        _this.getActiveMessageContainer = function () {
            // There can be two active containers at the same time. Figure out what to do in that situation.
            var activeContainers = [
                document.querySelector('div.msg-convo-wrapper.msg-thread.msg-thread--pillar'),
                document.querySelector('div.msg-convo-wrapper.msg-overlay-conversation-bubble'),
            ].filter(Boolean);
            if (!(activeContainers === null || activeContainers === void 0 ? void 0 : activeContainers.length)) {
                console.error('No active message containers found.');
                return null;
            }
            return activeContainers === null || activeContainers === void 0 ? void 0 : activeContainers[0];
        };
        return _this;
    }
    LinkedInAssistHandler.prototype.detect = function () {
        var is = (0, websites_1.isLinkedInSite)();
        if (is) {
            console.info('Linkedin page detected from LinkedIn assistant handler.');
        }
        return is;
    };
    return LinkedInAssistHandler;
}(handler_1.Handler));
exports.LinkedInAssistHandler = LinkedInAssistHandler;
