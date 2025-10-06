"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isGmailSite = exports.isGoogleCalendarSite = exports.isOutlookSite = exports.isFacebookSite = exports.isTwitterSite = exports.isInstagramDMSite = exports.isInstagramSite = exports.isLinkedInSite = exports.isSuperhumanSite = exports.isDexSite = exports.getWebsiteInString = exports.getWebsiteFromName = exports.getWebsiteFromUrl = exports.websites = exports.extensionWebsiteDomains = void 0;
exports.extensionWebsiteDomains = [
    // "phantombuster.com",
    // "v2staging.phantombuster.io",
    // "phantomcompany.com",
    // "phantomcompany.io",
    'localhost',
    // "zapier.com",
    'danahq.com',
    // INSERT STAGING URLs
    // "facebook.com",
    // "github.com",
    // "instagram.com",
    // "intercom.io",
    // "linkedin.com",
    // "medium.com",
    // "producthunt.com",
    // "slack.com",
    // "twitter.com",
    // "uber.com",
    // "youtube.com",
    // "quora.com",
    // "pinterest.com",
];
exports.websites = [
    {
        name: 'Facebook',
        match: '/facebook',
        url: 'https://www.facebook.com/',
        cookies: [
            { name: 'c_user', domain: '.facebook.com' },
            { name: 'xs', domain: '.facebook.com' },
        ],
    },
    {
        name: 'GitHub',
        match: '/github',
        url: 'https://github.com/',
        cookies: [{ name: 'user_session', domain: 'github.com' }],
    },
    {
        name: 'Instagram',
        match: '/instagram',
        url: 'https://www.instagram.com/',
        cookies: [{ name: 'sessionid', domain: '.instagram.com' }],
    },
    {
        name: 'Intercom',
        match: '/intercom',
        url: 'https://app.intercom.io',
        cookies: [{ name: '_intercom_session', domain: 'app.intercom.io' }],
    },
    {
        name: 'Quora',
        match: '/quora',
        url: 'https://quora.com',
        cookies: [{ name: 'm-b', domain: '.quora.com' }],
    },
    {
        name: 'LinkedIn',
        match: '/linkedin',
        url: 'https://www.linkedin.com/',
        cookies: [
            { name: 'li_at', domain: '.www.linkedin.com' },
            { name: 'li_at', domain: '.linkedin.com' },
            { name: 'JSESSIONID', domain: '.www.linkedin.com' },
            { name: 'JSESSIONID', domain: '.linkedin.com' },
        ],
    },
    {
        name: 'Medium',
        match: '/medium',
        url: 'https://www.medium.com',
        cookies: [
            { name: 'uid', domain: '.medium.com' },
            { name: 'sid', domain: '.medium.com' },
        ],
    },
    {
        name: 'Pinterest',
        match: '/pinterest',
        url: 'https://pinterest.com',
        cookies: [{ name: '_pinterest_sess', domain: '.pinterest.com' }],
    },
    {
        name: 'Product Hunt',
        match: '/product-hunt',
        url: 'https://www.producthunt.com',
        cookies: [
            { name: '_producthunt_session_production', domain: '.producthunt.com' },
        ],
    },
    {
        name: 'Slack',
        match: '/slack',
        url: 'https://www.slack.com',
        cookies: [{ name: 'd', domain: '.slack.com' }],
    },
    {
        name: 'Twitter',
        match: '/twitter',
        url: 'https://twitter.com/',
        cookies: [{ name: 'auth_token', domain: '.twitter.com' }],
    },
    {
        name: 'Uber',
        match: '/uber',
        url: 'https://riders.uber.com',
        cookies: [
            { name: 'csid', domain: '.riders.uber.com' },
            { name: 'sid', domain: '.uber.com' },
        ],
    },
    {
        name: 'Youtube',
        match: '/youtube',
        url: 'https://www.youtube.com',
        cookies: [
            { name: 'HSID', domain: '.youtube.com' },
            { name: 'SID', domain: '.youtube.com' },
            { name: 'SSID', domain: '.youtube.com' },
        ],
    },
    {
        name: 'TikTok',
        match: '/tiktok',
        url: 'https://www.tiktok.com/',
        cookies: [{ name: 'sessionid', domain: '.tiktok.com' }],
    },
];
var getWebsiteFromUrl = function (url) {
    var matchingWebsites = exports.websites.filter(function (website) { return url.toLowerCase().indexOf(website.match.toLowerCase()) > -1; });
    if (matchingWebsites.length === 1) {
        return matchingWebsites[0];
    }
    return null;
};
exports.getWebsiteFromUrl = getWebsiteFromUrl;
var getWebsiteFromName = function (name) {
    var matchingWebsites = exports.websites.filter(function (website) { return website.name === name; });
    if (matchingWebsites.length === 1) {
        return matchingWebsites[0];
    }
    return null;
};
exports.getWebsiteFromName = getWebsiteFromName;
var getWebsiteInString = function (name) {
    var matchingWebsites = exports.websites.filter(function (website) { return name.toLowerCase().indexOf(website.name.toLowerCase()) > -1; });
    if (matchingWebsites.length === 1) {
        return matchingWebsites[0];
    }
    return null;
};
exports.getWebsiteInString = getWebsiteInString;
var isDexSite = function () {
    var siteNameMeta = document.querySelector('meta[property="og:site_name"]');
    return ((siteNameMeta === null || siteNameMeta === void 0 ? void 0 : siteNameMeta.content) === 'PhantomBuster' ||
        (siteNameMeta === null || siteNameMeta === void 0 ? void 0 : siteNameMeta.content) === "Dex - the personal CRM you'll want to use." ||
        window.location.hostname.indexOf('getdex.com') > -1 ||
        window.location.hostname.indexOf('localhost') > -1);
};
exports.isDexSite = isDexSite;
var isSuperhumanSite = function () {
    return window.location.hostname.indexOf('superhuman.com') > -1;
};
exports.isSuperhumanSite = isSuperhumanSite;
var isLinkedInSite = function () {
    return window.location.hostname.indexOf('linkedin.com') > -1;
};
exports.isLinkedInSite = isLinkedInSite;
var isInstagramSite = function () {
    return window.location.hostname.indexOf('instagram.com') > -1;
};
exports.isInstagramSite = isInstagramSite;
var isInstagramDMSite = function () {
    return (0, exports.isInstagramSite)() && window.location.pathname.startsWith('/direct');
};
exports.isInstagramDMSite = isInstagramDMSite;
var isTwitterSite = function () {
    return window.location.hostname.indexOf('x.com') > -1;
};
exports.isTwitterSite = isTwitterSite;
var isFacebookSite = function () {
    return window.location.hostname.indexOf('facebook.com') > -1;
};
exports.isFacebookSite = isFacebookSite;
var isOutlookSite = function () {
    return (window.location.hostname.indexOf('live.com') > -1 ||
        window.location.hostname.indexOf('outlook.com') > -1 ||
        window.location.hostname.indexOf('office.com') > -1);
};
exports.isOutlookSite = isOutlookSite;
var isGoogleCalendarSite = function () {
    return window.location.hostname.indexOf('calendar.google.com') > -1;
};
exports.isGoogleCalendarSite = isGoogleCalendarSite;
var isGmailSite = function () {
    return (window.location.hostname.indexOf('mail.google.com') > -1 ||
        window.location.hostname.indexOf('inbox.google.com') > -1);
};
exports.isGmailSite = isGmailSite;
