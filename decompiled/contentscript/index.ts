"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Handler = exports.handlers = void 0;
/*
import { PhantombusterOldSetup } from "./phantombusterOldSetup"
import { PhantombusterNewSetup } from "./phantombusterNewSetup"
import { ZapierCustomizeLaunch } from "./zapierCustomizeLaunch"*/
// import { DanaNewSetup } from "./danaNewSetup"
var all_1 = require("./all");
var liconnect_1 = require("./liconnect"); // Sets body params and sends cookies to page
var superhuman_1 = require("./superhuman"); // Runs thes superhuman logic
var linkedin_1 = require("./linkedin"); // Runs thes superhuman logic
var instagram_page_1 = require("./instagram-page");
var instagram_dm_page_1 = require("./instagram-dm-page");
var twitter_page_1 = require("./twitter-page");
var linkedin_assist_1 = require("./linkedin-assist");
var dex_page_1 = require("./dex-page");
var facebook_page_1 = require("./facebook-page");
var outlook_1 = require("./outlook");
var google_calendar_1 = require("./google-calendar");
var gmail_1 = require("./gmail");
exports.handlers = [
    liconnect_1.LinkedInConnectHandler,
    superhuman_1.SuperhumanHandler,
    linkedin_1.LinkedInPageHandler,
    instagram_page_1.InstagramPageHandler,
    instagram_dm_page_1.InstagramDMPageHandler,
    twitter_page_1.TwitterPageHandler,
    linkedin_assist_1.LinkedInAssistHandler,
    dex_page_1.DexPageHandler,
    facebook_page_1.FacebookPageHandler,
    outlook_1.OutlookPageHandler,
    google_calendar_1.GoogleCalendarHandler,
    gmail_1.GmailHandler,
    /*
      PhantombusterOldSetup,
      PhantombusterNewSetup,
      ZapierCustomizeLaunch, */
    // DanaNewSetup,
    all_1.All,
];
var handler_1 = require("./handler");
Object.defineProperty(exports, "Handler", { enumerable: true, get: function () { return handler_1.Handler; } });
