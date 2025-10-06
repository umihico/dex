"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.insertLinkedInSidebarButton = exports.insertDexFloatingButton = exports.SIDEBAR_BUTTON_ID = exports.FLOATING_BUTTON_ID = void 0;
var domUtils_1 = require("../domUtils");
exports.FLOATING_BUTTON_ID = 'dex-floating-button';
exports.SIDEBAR_BUTTON_ID = 'dex-sidebar-button';
var STYLE_ID = 'dex-floating-button-styles';
var insertDexFloatingButton = function (_a) {
    var _b = _a === void 0 ? {
        removeWhenExists: false,
    } : _a, removeWhenExists = _b.removeWhenExists;
    var css = "\n  #dex-floating-button {\n    height: 46px;\n    width: 46px;\n    position: fixed;\n    top: 120px;\n    right: 16px;\n    z-index: 9999;\n    background-color: #456EE8;\n    border-radius: 40px;\n    cursor: pointer;\n    opacity: .9;\n    transition: opacity 0.5s, background 0.5s;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n  }\n\n  #dex-floating-button:hover {\n    opacity: 1;\n    background-color: #3656B5;\n  }\n\n  #dex-floating-button-icon {\n    opacity: 1;\n    height: 22px;\n    width: 22px;\n    padding-left: 2px;\n  }\n  ";
    var existingStyles = document.getElementById(STYLE_ID);
    if (!existingStyles) {
        (0, domUtils_1.injectStyles)({ css: css, id: STYLE_ID });
    }
    var existingButton = document.querySelector("#".concat(exports.FLOATING_BUTTON_ID));
    if (existingButton) {
        if (removeWhenExists) {
            existingButton === null || existingButton === void 0 ? void 0 : existingButton.remove();
            return;
        }
        return existingButton;
    }
    var button = document.createElement('div');
    button.id = exports.FLOATING_BUTTON_ID;
    button.className = 'fade-in';
    var icon = document.createElement('img');
    icon.src = 'https://getdex.com/dex_extension_logo_sq_white.svg';
    icon.id = 'dex-floating-button-icon';
    icon.alt = 'Dex Icon';
    button.appendChild(icon);
    document.body.append(button);
    button.onclick = function () {
        if (!(window === null || window === void 0 ? void 0 : window.rolodexData)) {
            console.error('window.rolodexData was not found.');
            return;
        }
        window.open((0, domUtils_1.rolodexDataToURL)(window === null || window === void 0 ? void 0 : window.rolodexData), '_blank');
    };
    return button;
};
exports.insertDexFloatingButton = insertDexFloatingButton;
var insertLinkedInSidebarButton = function (parentEl, insertMode, fullWidth) {
    if (insertMode === void 0) { insertMode = 'afterbegin'; }
    if (fullWidth === void 0) { fullWidth = false; }
    // CSS string that conditionally includes the width: 100%; rule based on fullWidth
    var css = "\n    #dex-sidebar-button {\n        margin-bottom: 8px;\n        ".concat(fullWidth ? 'width: 100%;' : '', "\n    }\n    #dex-sidebar-button:hover {\n        background-color: #3656B5 !important;\n    }\n    ");
    var existingStyle = document.getElementById('rolodex-style');
    if (!existingStyle) {
        var style = document.createElement('style');
        style.id = 'rolodex-style'; // Set an ID for the style element
        style.appendChild(document.createTextNode(css));
        document.getElementsByTagName('head')[0].appendChild(style);
    }
    // Check if the button already exists and don't do anything if it does
    var existingButton = document.querySelector('#dex-sidebar-button');
    if (existingButton) {
        return existingButton;
        // existingButton.remove();
    }
    // Create the button element
    var button = document.createElement('button');
    button.id = exports.SIDEBAR_BUTTON_ID; // Set the button ID
    button.textContent = 'Open in Dex'; // Set the button text
    // Add the image to the button
    var img = document.createElement('img');
    img.src = 'https://getdex.com/dex_extension_logo_sq_white.svg';
    img.alt = 'Dex Icon';
    img.style.width = '20px';
    img.style.marginRight = '8px';
    // Style the button here to match the attached image's appearance
    button.style.padding = '10px 12px';
    button.style.fontSize = '14px';
    button.style.backgroundColor = '#456EE8';
    button.style.color = 'white';
    button.style.borderRadius = '6px';
    button.style.display = 'flex';
    button.style.alignItems = 'center';
    // Add transition styles
    button.style.transition = 'all 0.2s ease';
    button.style.cursor = 'pointer';
    button.style.border = 'none';
    // Append the image to the button
    button.prepend(img);
    // Insert the button into the parent element
    if (parentEl) {
        parentEl.insertAdjacentElement(insertMode, button);
    }
    else {
        console.error('insertRolodexButton parentEl does not exist');
        return null;
    }
    button.onclick = function () {
        if (!(window === null || window === void 0 ? void 0 : window.rolodexData)) {
            console.error('window.rolodexData was not found.');
            return;
        }
        window.open((0, domUtils_1.rolodexDataToURL)(window === null || window === void 0 ? void 0 : window.rolodexData), '_blank');
    };
    return button;
};
exports.insertLinkedInSidebarButton = insertLinkedInSidebarButton;
