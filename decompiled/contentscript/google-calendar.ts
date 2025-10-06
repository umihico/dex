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
exports.GoogleCalendarHandler = void 0;
var lodash_es_1 = require("lodash-es");
var domUtils_1 = require("../../shared/domUtils");
var websites_1 = require("../../shared/websites");
var handler_1 = require("./handler");
var mutationObserver_1 = require("../../shared/mutationObserver");
var buttons_1 = require("../../shared/buttons");
var extension_1 = require("@dex/zod-helpers/schemas/extension");
var ATTENDEE_SELECTOR = 'div.nBzcnc.Zce9sc.K8SUFe.X4Mf1d';
var DEX_ATTENDEE_BUTTON_ID = 'dex-gcal-attendee-button';
var DEX_ATTENDEE_BUTTONS_WRAPPER_ID = 'dex-gcal-attendee-buttons-wrapper';
var GCAL_DEX_STYLES = "\n.dex-icon {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    background: #4C79FF;\n    border-radius: 50%;\n    color: white;\n    padding: 2px;\n    height: 24px;\n    width: 24px;\n    border: none;\n    transition: all 100ms ease-in-out;\n}\n\n.dex-icon img {\n    width: 12px;\n    height: 12px;\n    pointer-events: none;\n}\n\n.getInfo-button {\n    background: #4C79FF; /*change this for different blue shade for Dex button*/\n    color: #fff;\n    border: none;\n    padding: 0px 16px;\n    border-radius: 4px;\n    line-height: 34px;\n    font-family: \"Google Sans\",Roboto,Arial,sans-serif;\n    font-weight: 500;\n    cursor: pointer;\n    transition: background .2s;\n}\n\n.getInfo-button:disabled {\n    pointer-events: none;\n  }\n\n.getInfo-button:hover {\n    background: #2e64ac;\n}\n\n.getInfo-button:focus {\n    outline: none;\n}\n\n.getInfo-button-error {\n    background: rgb(205, 86, 86);\n    padding: 5px 10px;\n}\n\n.getInfo-button-error:hover {\n    background: rgb(166, 67, 67);\n}\n";
var GoogleCalendarHandler = /** @class */ (function (_super) {
    __extends(GoogleCalendarHandler, _super);
    function GoogleCalendarHandler() {
        var _this = _super.call(this) || this;
        _this.destroy = function () {
            var _a;
            (_a = _this.observer) === null || _a === void 0 ? void 0 : _a.disconnect();
            return;
        };
        _this.callback = (0, lodash_es_1.debounce)(function () {
            _this.addAttendeesButtons();
            _this.addDexNoteButton();
        }, 100);
        _this.addAttendeesButtons = function () {
            var _a;
            var attendeesElements = (_a = _this.targetNode) === null || _a === void 0 ? void 0 : _a.querySelectorAll(ATTENDEE_SELECTOR);
            if (!(attendeesElements === null || attendeesElements === void 0 ? void 0 : attendeesElements.length)) {
                console.warn('No attendees were found.');
                return;
            }
            attendeesElements === null || attendeesElements === void 0 ? void 0 : attendeesElements.forEach(function (el) {
                var _a, _b, _c;
                var name = (_b = (_a = el.querySelector('.QReV7')) === null || _a === void 0 ? void 0 : _a.textContent) === null || _b === void 0 ? void 0 : _b.trim();
                var email = (_c = el.dataset) === null || _c === void 0 ? void 0 : _c.email;
                var avatarEl = el === null || el === void 0 ? void 0 : el.querySelector('div.xsCLGd');
                if (!name || !email) {
                    return;
                }
                if (el === null || el === void 0 ? void 0 : el.querySelector("#".concat(DEX_ATTENDEE_BUTTONS_WRAPPER_ID))) {
                    return;
                }
                var wrapper = document.createElement('div');
                wrapper.id = DEX_ATTENDEE_BUTTONS_WRAPPER_ID;
                wrapper.style.display = 'flex';
                wrapper.style.alignItems = 'center';
                wrapper.style.gap = '8px';
                var existingLinkedInButton = el.querySelector("#".concat(buttons_1.DEX_LINKEDIN_BUTTON_ID));
                if (!existingLinkedInButton) {
                    var linkedInButton = (0, buttons_1.LinkedInButton)({
                        iconSrc: 'https://getdex.com/extension_assets/linkedin_gcal.svg',
                        classes: ['dex-attendee-button'],
                        onclick: function () {
                            (0, domUtils_1.handleLinkedInOpen)(name ? name : email.substring(0, email.indexOf('@')));
                        },
                    });
                    wrapper.appendChild(linkedInButton);
                }
                var existingDexButton = el.querySelector("#".concat(DEX_ATTENDEE_BUTTON_ID));
                if (!existingDexButton) {
                    // Create button for Dex
                    var dexbutton = document.createElement('div');
                    dexbutton.id = DEX_ATTENDEE_BUTTON_ID;
                    dexbutton.classList.add('dex-attendee-button');
                    // libutton.setAttribute('role', 'menuitem');
                    dexbutton.setAttribute('data-is-focusable', 'true');
                    // libutton.classList.add('dex-linkedin-icon');
                    // Add styles to make button cursor:pointer ane background-color transparent
                    dexbutton.style.backgroundColor = 'transparent';
                    dexbutton.style.cursor = 'pointer';
                    dexbutton.style.width = '24px';
                    dexbutton.style.height = '24px';
                    // Add image inside button
                    var deximg = document.createElement('img');
                    deximg.src =
                        'https://getdex.com/extension_assets/dex_extension_logo_sq.svg';
                    // img.className = 'getInfo-button';
                    deximg.style.pointerEvents = 'none';
                    deximg.style.width = '18px';
                    deximg.style.height = '18px';
                    // Add onclick event
                    dexbutton.addEventListener('click', function (e) {
                        var _a, _b;
                        e.preventDefault();
                        e.stopPropagation();
                        // If there is an @ in the name, we only have email, and we only want the text before '@
                        var liName = name.indexOf('@') > -1
                            ? name.substring(0, name.indexOf('@'))
                            : name;
                        var avatarUrl = (_b = (0, domUtils_1.extractBackgroundImageUrl)((_a = avatarEl === null || avatarEl === void 0 ? void 0 : avatarEl.style) === null || _a === void 0 ? void 0 : _a.backgroundImage)) === null || _b === void 0 ? void 0 : _b.replace('=s48', '=s256');
                        _this.handleEmailOpen(liName, email, avatarUrl);
                    });
                    dexbutton.appendChild(deximg);
                    wrapper.appendChild(dexbutton);
                }
                el === null || el === void 0 ? void 0 : el.appendChild(wrapper);
            });
        };
        _this.addDexNoteButton = function () {
            var _a;
            if ((_a = _this.targetNode) === null || _a === void 0 ? void 0 : _a.querySelector("#getInfo-button")) {
                return;
            }
            // create a parent div for button
            var div = document.createElement('div');
            div.style.display = 'flex';
            div.style.gap = '12px';
            div.style.alignItems = 'center';
            div.style.paddingLeft = '28px';
            div.style.paddingTop = '2px';
            div.style.paddingBottom = '2px';
            // create icon
            var iconDiv = document.createElement('div');
            iconDiv.classList.add('dex-icon');
            iconDiv.id = 'dex-icon';
            // Add image inside icon div
            var img = document.createElement('img');
            img.src =
                'https://getdex.com/extension_assets/dex_extension_logo_sq_white.svg';
            img.style.pointerEvents = 'none';
            img.style.objectFit = 'contain';
            iconDiv.appendChild(img);
            // Create button
            var button = document.createElement('button');
            button.textContent = 'Leave a Dex note';
            button.classList.add('getInfo-button');
            button.id = 'getInfo-button';
            // Add onclick event
            button.addEventListener('click', function (e) {
                e.preventDefault();
                _this.getInfo();
            });
            div.appendChild(iconDiv);
            div.appendChild(button);
            var target = document.querySelector('.Pp6W3c.euKSHb');
            target.insertAdjacentElement('beforebegin', div);
            // Add dex icons to attendees too
        };
        _this.handleEmailOpen = function (name, email, avatarUrl) {
            window.rolodexData = __assign({ name: name, email: email, source: extension_1.ExtensionContactSource.gmail }, (avatarUrl && {
                image_source: avatarUrl,
            }));
            if (!(window === null || window === void 0 ? void 0 : window.rolodexData)) {
                console.error('window.rolodexData was not found.');
                return;
            }
            window.open((0, domUtils_1.rolodexDataToURL)(window === null || window === void 0 ? void 0 : window.rolodexData), '_blank');
        };
        _this.getInfo = function () {
            var _a, _b;
            var eventName = (_a = document.querySelector('.UfeRlc')) === null || _a === void 0 ? void 0 : _a.textContent;
            var attendeesDiv = document.querySelectorAll('.nBzcnc.Zce9sc.K8SUFe.X4Mf1d');
            // An array of objects of form {name: string, email: string}
            var attendees = [];
            Array.from(attendeesDiv).forEach(function (el) {
                var _a, _b;
                var name = (_b = (_a = el.querySelector('.QReV7')) === null || _a === void 0 ? void 0 : _a.textContent) === null || _b === void 0 ? void 0 : _b.trim();
                var email = el.dataset.hovercardId;
                if (name && email) {
                    attendees.push({ name: name, email: email });
                }
            });
            var date = (_b = document.querySelector('.AzuXid.O2VjS.CyPPBf')) === null || _b === void 0 ? void 0 : _b.textContent;
            var eventTimestamp = _this.convertToUTCTimestamp(date);
            var openURL = "https://getdex.com/appv3/?action=eventHandler&actionType=google_calendar&eventName=".concat(encodeURIComponent(eventName), "&attendees=").concat(encodeURIComponent(JSON.stringify(attendees)), "&eventTimestamp=").concat(encodeURIComponent(eventTimestamp));
            window.open(openURL, '_blank');
        };
        /**
         * Convert a formatted string to a UTC timestamp.
         *
         * @param {string} str - The formatted date and time string.
         * @returns {number | null} - The UTC timestamp or null if an error occurs.
         */
        _this.convertToUTCTimestamp = function (str) {
            try {
                // Split the string into date and time components
                var _a = str.split('⋅'), datePart = _a[0], timePart = _a[1];
                // Extract the date and start time using regular expressions
                var dateMatch = datePart.trim().match(/([a-zA-Z]+,\s[a-zA-Z]+\s\d+)/);
                var timeMatch = timePart
                    .trim()
                    .match(/(\d+:\d+)\s*–\s*(\d+:\d+)([apmAPM]+)/);
                if (!dateMatch || !timeMatch)
                    return null;
                var dateString = dateMatch[1];
                var startTime = timeMatch[1];
                var period = timeMatch[3].toUpperCase();
                // Get the current year
                var currentYear = new Date().getFullYear();
                // Construct the full date and time string
                var startDateTimeString = "".concat(dateString, ", ").concat(currentYear, " ").concat(startTime, " ").concat(period);
                // Create a Date object from the string
                var startDate = new Date(Date.parse(startDateTimeString));
                // Convert the Date object to a UTC timestamp
                var utcTimestamp = startDate.getTime();
                return String(utcTimestamp);
            }
            catch (err) {
                console.error('An error occurred:', err);
                return null;
            }
        };
        return _this;
    }
    GoogleCalendarHandler.prototype.detect = function () {
        var is = (0, websites_1.isGoogleCalendarSite)();
        if (is) {
            console.info('Detected Google Calendar.');
        }
        return is;
    };
    GoogleCalendarHandler.prototype.run = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _a, _b, _c, _d;
            return __generator(this, function (_e) {
                this.targetNode =
                    (_b = (_a = this.targetNode) !== null && _a !== void 0 ? _a : document.getElementById('yDmH0d')) !== null && _b !== void 0 ? _b : document.body;
                if (!this.targetNode) {
                    return [2 /*return*/];
                }
                (0, domUtils_1.injectStyles)({ css: GCAL_DEX_STYLES, id: 'GCAL_DEX_STYLES' });
                this.observer = (_c = this.observer) !== null && _c !== void 0 ? _c : new MutationObserver(this.callback);
                (_d = this.observer) === null || _d === void 0 ? void 0 : _d.observe(this.targetNode, __assign(__assign({}, mutationObserver_1.mutationObserverConfig), { attributes: false, characterData: false }));
                return [2 /*return*/];
            });
        });
    };
    GoogleCalendarHandler.prototype.onMessage = function (_msg) { };
    return GoogleCalendarHandler;
}(handler_1.Handler));
exports.GoogleCalendarHandler = GoogleCalendarHandler;
