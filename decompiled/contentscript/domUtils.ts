"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.extractBackgroundImageUrl = extractBackgroundImageUrl;
exports.rolodexDataToURL = rolodexDataToURL;
exports.insertDexButton = insertDexButton;
exports.removeTrailingSlash = removeTrailingSlash;
exports.removeQueryStr = removeQueryStr;
exports.promisePoll = promisePoll;
exports.waitForElement = waitForElement;
exports.getInnerText = getInnerText;
exports.parsePersonName = parsePersonName;
exports.injectStyles = injectStyles;
exports.getFacebookSlug = getFacebookSlug;
exports.handleLinkedInOpen = handleLinkedInOpen;
/**
 * Extracts the URL from a CSS style string specifically formatted with a background-image property.
 * The function uses regular expressions to safely parse the URL and decode it, handling possible exceptions.
 *
 * @param styleString The CSS style string containing the background-image property.
 * @returns A clean, decoded URL string or an empty string if the URL could not be extracted or decoded.
 */
function extractBackgroundImageUrl(styleString) {
    try {
        // Regular expression to find the url(...) part within the style string
        // It looks for 'url(' followed by an optional quote character (either single or double),
        // then captures everything until the next occurrence of the same optional quote followed by ')'.
        // The lazy quantifier `?` ensures it captures the shortest match to handle nested quotes correctly.
        if (!styleString)
            return null;
        var regex = /url\((['"]?)(.*?)\1\)/;
        // Execute the regex on the input string to find matches
        var match = styleString.match(regex);
        // If there's no match, return an empty string as we couldn't find a URL
        if (!match) {
            return '';
        }
        // Extract the URL part from the regex match (it's the second group in the pattern)
        var url = match[2];
        // Decode the URL to handle any encoded characters (e.g., %20 for space)
        // This uses decodeURIComponent which will throw an error if the URL contains invalid escape sequences
        var decodedUrl = decodeURIComponent(url);
        return decodedUrl;
    }
    catch (error) {
        // If there's any error (typically in URL decoding), log the error and return an empty string
        console.error('Failed to extract or decode the URL:', error);
        return null;
    }
}
/**
 * Converts a user information object to a URL with query parameters.
 * @param {object} userInfo - An object containing user data.
 * @returns {string} - A URL string with user data encoded as query parameters.
 */
function rolodexDataToURL(userInfo) {
    // Base URL for the Rolodex CRM extension handler
    var isDevelopmentMode = process.env.NODE_ENV === 'development';
    var baseUrl = isDevelopmentMode
        ? 'http://localhost:3000/extensionHandler?'
        : 'https://getdex.com/appv3/extensionHandler?';
    var params = new URLSearchParams();
    // Iterate over each key in the userInfo object
    for (var key in userInfo) {
        if (userInfo.hasOwnProperty(key)) {
            // Check if the value is not null before appending
            if (userInfo[key] !== null && userInfo[key]) {
                params.append(key, userInfo[key]);
            }
        }
    }
    // Return the complete URL with all the valid, non-null parameters
    return baseUrl + params.toString();
}
function insertDexButton(parentEl, insertMode, fullWidth, _a) {
    if (insertMode === void 0) { insertMode = 'afterbegin'; }
    if (fullWidth === void 0) { fullWidth = false; }
    var _b = _a === void 0 ? {} : _a, radius = _b.radius, padding = _b.padding, fontSize = _b.fontSize, mb = _b.mb, mt = _b.mt, mr = _b.mr, h = _b.h, buttonText = _b.buttonText, pl = _b.pl, width = _b.width;
    // CSS string that conditionally includes the width: 100%; rule based on fullWidth
    var css = "\n    #rolodex-button {\n        ".concat(mt ? "margin-top: ".concat(mt, ";") : '', "\n        ").concat(mr ? "margin-right: ".concat(mr, ";") : '', "\n        margin-bottom: ").concat(mb !== null && mb !== void 0 ? mb : '8px', ";\n        ").concat(width ? "width: ".concat(width, ";") : fullWidth ? 'width: 100%;' : '', "\n        ").concat(h ? "height: ".concat(h, ";") : '', "\n        ").concat(pl ? "padding-left: ".concat(pl, ";") : '', "\n    }\n    #rolodex-button:hover {\n        background-color: #456EE8 !important;\n    }\n    ");
    var existingStyle = document.getElementById('rolodex-style');
    if (!existingStyle) {
        var style = document.createElement('style');
        style.id = 'rolodex-style'; // Set an ID for the style element
        style.appendChild(document.createTextNode(css));
        document.getElementsByTagName('head')[0].appendChild(style);
    }
    // Check if the button already exists and don't do anything if it does
    var existingButton = document.querySelector('#rolodex-button');
    if (existingButton) {
        return existingButton;
        // existingButton.remove();
    }
    // Create the button element
    var button = document.createElement('button');
    button.id = 'rolodex-button';
    button.textContent = buttonText !== null && buttonText !== void 0 ? buttonText : 'Open in Dex'; // Set the button text
    // Add the image to the button
    var img = document.createElement('img');
    img.src = 'https://getdex.com/dex_extension_logo_sq_white.svg'; // Set the image path
    img.alt = 'Dex Icon';
    img.style.width = '14px';
    img.style.height = '14px';
    img.style.marginRight = '8px';
    // Style the button here to match the attached image's appearance
    button.style.fontFamily =
        'system-ui, -apple-system, BlinkMacSystemFont, sans-serif';
    button.style.padding = padding !== null && padding !== void 0 ? padding : '6px';
    button.style.fontSize = fontSize !== null && fontSize !== void 0 ? fontSize : '12px';
    button.style.backgroundColor = '#4C79FF';
    button.style.color = 'white';
    button.style.borderRadius = radius !== null && radius !== void 0 ? radius : '6px';
    button.style.display = 'flex';
    button.style.alignItems = 'center';
    // Add transition styles
    button.style.transition = 'all 0.3s ease';
    button.style.cursor = 'pointer';
    button.style.border = 'none';
    // Append the image to the button
    button.prepend(img);
    // Insert the button into the parent element
    if (parentEl) {
        parentEl.insertAdjacentElement(insertMode, button);
    }
    else {
        console.error('insertDexButton parentEl does not exist');
        return null;
    }
    button.onclick = function () {
        // Add the button click event here
        console.log('Rolodex button clicked', window.rolodexData);
        console.log('Rolodex button clicked to navigate', rolodexDataToURL(window.rolodexData));
        // Open the URL in a new tab
        window.open(rolodexDataToURL(window.rolodexData), '_blank');
    };
    return button;
}
function removeTrailingSlash(strEl, removeQuery) {
    if (removeQuery === void 0) { removeQuery = true; }
    if (strEl) {
        // Remove anything past a '/'
        var newStr = strEl[strEl.length - 1] === '/'
            ? strEl.substring(0, strEl.length - 1)
            : strEl;
        // Remove anything past a questionmark
        if (removeQuery) {
            newStr = newStr.includes('?')
                ? newStr.substring(0, newStr.indexOf('?'))
                : newStr;
        }
        return newStr;
    }
    return strEl;
}
function removeQueryStr(urlString) {
    if (urlString.includes('?')) {
        return "".concat(urlString.substring(0, urlString.indexOf('?')));
    }
    return urlString;
}
/**
 * Repeatedly polls for a condition to be met, based on a promise-returning function.
 * @param promiseFunction - Function that returns a promise with a truthy or falsy value indicating the condition state.
 * @param options - Configuration options including polling interval in milliseconds and maximum number of retries.
 * @returns - Resolves when the condition is met or rejects after max tries are exceeded.
 */
function promisePoll(promiseFunction, options) {
    if (options === void 0) { options = {}; }
    var _a = options.pollIntervalMs, pollIntervalMs = _a === void 0 ? 200 : _a, _b = options.maxTries, maxTries = _b === void 0 ? 30 : _b;
    var tryCounter = 0;
    var attempt = function (resolve, reject) {
        promiseFunction()
            .then(function (result) {
            if (result) {
                resolve(result);
            }
            else if (tryCounter++ < maxTries) {
                setTimeout(function () { return attempt(resolve, reject); }, pollIntervalMs);
            }
            else {
                reject(new Error('Maximum tries exceeded'));
            }
        })
            .catch(reject);
    };
    return new Promise(attempt);
}
/**
 * Uses promisePoll to wait for a specific DOM element to appear on the page.
 * @param selector - CSS selector of the element to wait for.
 * @param timeout - Time in milliseconds to wait before giving up.
 * @returns - A promise that resolves with the element when it appears.
 */
function waitForElement(selector, timeout) {
    if (timeout === void 0) { timeout = 3000; }
    var elementExists = function () {
        var el = document.querySelector(selector);
        return Promise.resolve(el || null); // Return the element if found, otherwise null
    };
    return promisePoll(elementExists, {
        pollIntervalMs: 100,
        maxTries: Math.ceil(timeout / 100), // Calculate max tries based on the timeout and interval
    }).then(function (result) {
        if (result) {
            return result; // Return the found element
        }
        else {
            throw new Error('Element not found within the specified timeout'); // Throw error if the element is not found
        }
    });
}
/**
 * Retrieves the trimmed inner text of an element.
 * @param el - The DOM element from which to get the inner text.
 * @returns - The trimmed inner text of the element, or an empty string if the element is null.
 */
function getInnerText(el) {
    var _a;
    return el ? ((_a = el.textContent) === null || _a === void 0 ? void 0 : _a.trim()) || '' : '';
}
function parsePersonName(personName) {
    if (personName.includes(',')) {
        return personName.substring(0, personName.indexOf(',')).trim();
    }
    if (personName.includes('(') &&
        personName.lastIndexOf(' ') < personName.indexOf('(')) {
        return personName.substring(0, personName.indexOf('(')).trim();
    }
    return personName.trim();
}
function injectStyles(_a) {
    var css = _a.css, id = _a.id;
    var existingStyles = id ? document.getElementById(id) : null;
    if (existingStyles) {
        return;
    }
    var el = document.createElement('style');
    el.id = id !== null && id !== void 0 ? id : '';
    el.appendChild(document.createTextNode(css));
    document.head.appendChild(el);
}
function getFacebookSlug(profileURL) {
    var urlString = removeTrailingSlash(profileURL, false);
    var slug = urlString.substring(urlString.lastIndexOf('/') + 1);
    if (slug.includes('?')) {
        var urlParams = new URLSearchParams(urlString.substring(urlString.indexOf('?')));
        var slugNoParams = removeQueryStr(slug);
        if (slugNoParams === 'profile.php') {
            slug = "".concat(slugNoParams, "?id=").concat(urlParams.get('id'));
        }
        else {
            slug = slugNoParams;
        }
    }
    return slug;
}
function handleLinkedInOpen(name) {
    var liLink = "https://getdex.com/linkHandler.html?link=https%3A%2F%2Fwww.linkedin.com%2Fsearch%2Fresults%2Fall%2F%3Fkeywords%3D".concat(encodeURI(name), "%26origin%3DGLOBAL_SEARCH_HEADER&event=user_extensionclick_outlook_linkedin");
    window.open(liLink, '_blank');
}
