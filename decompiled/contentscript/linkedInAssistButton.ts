"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAssistButton = exports.LINKEDIN_ASSIST_BUTTON_TEXT = void 0;
var domUtils_1 = require("../domUtils");
var css = "\n.generate-button {\n    background: #4C79FF;\n    border-radius: 100px;\n    color: white;\n    padding: 5px;\n    border: none;\n    cursor: pointer;\n    transition: all 100ms ease-in-out;\n    margin-right: 8px;\n    font-size: 12px;\n    font-family: sans-serif;\n}\n\n.generate-button:disabled {\n    pointer-events: none;\n  }\n\n.generate-button:hover {\n    background: #2e64ac;\n    box-shadow: 0 0 0px 3px #dedede;\n}\n\n.generate-button:focus {\n    outline: none;\n}\n\n.generate-button img {\n    width: 14px;\n    height: 14px;\n    pointer-events: none;\n}\n\n.generate-button-error {\n    background: rgb(205, 86, 86);\n    padding: 5px 10px;\n}\n\n.generate-button-error:hover {\n    background: rgb(166, 67, 67);\n}\n\n.generate-button-loading .spinner {\n    width: 14px;\n    height: 14px;\n    border: 3px solid white;\n    border-left-color: transparent;\n    border-right-color: transparent;\n    border-radius: 100%;\n    animation: rotate 1s linear infinite;\n}\n\n@keyframes rotate {\n    0% {\n        transform: rotate(0deg);\n    }\n    100% {\n        transform: rotate(360deg);\n    }\n}\n";
var STYLE_ID = 'dex-generate-button-styles';
exports.LINKEDIN_ASSIST_BUTTON_TEXT = 'AI';
var createAssistButton = function (node, _a) {
    var _b = _a === void 0 ? {} : _a, onclick = _b.onclick;
    if (!document.getElementById(STYLE_ID)) {
        (0, domUtils_1.injectStyles)({ css: css, id: STYLE_ID });
    }
    var existingButton = document.getElementById('generate-button');
    if (existingButton) {
        return existingButton;
    }
    var div = document.createElement('div');
    var button = document.createElement('button');
    button.disabled = true;
    button.id = 'generate-button';
    button.classList.add('generate-button');
    button.classList.add('msg-form__send-button', 'artdeco-button', 'artdeco-button--1');
    button.title = exports.LINKEDIN_ASSIST_BUTTON_TEXT;
    button.innerHTML = exports.LINKEDIN_ASSIST_BUTTON_TEXT;
    // Add image inside button
    var img = document.createElement('img');
    // img.src = browser.runtime.getURL('images/logo.png');
    img.src = 'https://getdex.com/dex_extension_logo_sq_white.svg';
    img.style.pointerEvents = 'none';
    img.style.marginRight = '4px';
    button.insertBefore(img, button.firstChild);
    if (onclick) {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            onclick(e);
        });
    }
    div.appendChild(button);
    node.insertBefore(div, node === null || node === void 0 ? void 0 : node.firstChild);
    return button;
};
exports.createAssistButton = createAssistButton;
