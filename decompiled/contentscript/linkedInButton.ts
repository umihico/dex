"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEX_LINKEDIN_BUTTON_ICON_STYLES_ID = exports.DEX_LINKEDIN_BUTTON_STYLES_ID = exports.DEX_LINKEDIN_BUTTON_ID = void 0;
exports.LinkedInButton = LinkedInButton;
var domUtils_1 = require("../domUtils");
exports.DEX_LINKEDIN_BUTTON_ID = 'dex-linkedin-button';
exports.DEX_LINKEDIN_BUTTON_STYLES_ID = "".concat(exports.DEX_LINKEDIN_BUTTON_ID, "-styles");
exports.DEX_LINKEDIN_BUTTON_ICON_STYLES_ID = "".concat(exports.DEX_LINKEDIN_BUTTON_ID, "-icon-styles");
function LinkedInButton(_a) {
    var _b;
    var _c = _a === void 0 ? {} : _a, onclick = _c.onclick, classes = _c.classes, buttonCss = _c.buttonCss, iconCss = _c.iconCss, _d = _c.iconSrc, iconSrc = _d === void 0 ? 'https://getdex.com/extension_assets/linkedin.svg' : _d;
    var libutton = document.createElement('button');
    libutton.id = exports.DEX_LINKEDIN_BUTTON_ID;
    libutton.setAttribute('role', 'menuitem');
    libutton.setAttribute('data-is-focusable', 'true');
    libutton.classList.add('dex-linkedin-icon');
    !!classes && (_b = libutton.classList).add.apply(_b, classes);
    libutton.style.border = 'none';
    libutton.style.backgroundColor = 'transparent';
    libutton.style.cursor = 'pointer';
    !!buttonCss &&
        (0, domUtils_1.injectStyles)({ css: buttonCss, id: exports.DEX_LINKEDIN_BUTTON_STYLES_ID });
    var liimg = document.createElement('img');
    liimg.src = iconSrc;
    liimg.style.pointerEvents = 'none';
    liimg.style.width = '18px';
    liimg.style.height = '18px';
    liimg.style.position = 'relative';
    liimg.style.top = '1px';
    !!iconCss &&
        (0, domUtils_1.injectStyles)({ css: iconCss, id: exports.DEX_LINKEDIN_BUTTON_ICON_STYLES_ID });
    libutton.appendChild(liimg);
    if (onclick) {
        libutton.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            onclick(e);
        });
    }
    return libutton;
}
