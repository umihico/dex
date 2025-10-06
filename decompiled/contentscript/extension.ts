"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExtensionContactMergeSchema = exports.ExtensionContactSchema = exports.ExtensionContactSource = void 0;
var zod_1 = require("zod");
var ExtensionContactSource;
(function (ExtensionContactSource) {
    ExtensionContactSource["facebook"] = "facebook";
    ExtensionContactSource["linkedin"] = "linkedin";
    ExtensionContactSource["twitter"] = "twitter";
    ExtensionContactSource["instagram"] = "instagram";
    ExtensionContactSource["superhuman"] = "superhuman";
    ExtensionContactSource["gmail"] = "gmail";
    ExtensionContactSource["outlook"] = "outlook";
    ExtensionContactSource["imessage"] = "imessage_sync";
    ExtensionContactSource["whatsapp"] = "whatsapp";
    ExtensionContactSource["phone_calls_sync"] = "phone_calls_sync";
})(ExtensionContactSource || (exports.ExtensionContactSource = ExtensionContactSource = {}));
exports.ExtensionContactSchema = zod_1.z.object({
    name: zod_1.z.string().optional().nullable(),
    slug: zod_1.z.string().optional().nullable(),
    company: zod_1.z.string().optional().nullable(),
    education: zod_1.z.string().optional().nullable(),
    email: zod_1.z.string().email().optional().nullable(),
    location: zod_1.z.string().optional().nullable(),
    source: zod_1.z.nativeEnum(ExtensionContactSource),
    title: zod_1.z.string().optional().nullable(),
    bio: zod_1.z.string().optional().nullable(),
    /**
     * Setting an `image_url` would instantly show the avatar loading from
     * the remote source of wherever the image was sourced from. For eg. LinkedIn.
     * But since most of these sources have expirable image URLs, we would need to
     * store them in our storage to avoid relying the 3rd party image servers. For this reason,
     * we allow setting both `image_source` and `image_url`.
     */
    image_url: zod_1.z.string().optional().nullable(),
    /**
     * Setting `image_source` would cause the `onContactChange` cloud function (background job of sorts)
     * to fetch & upload this image to our cloud storage bucket. This way, we don't rely on 3rd party image
     * servers. For example, Facebook profile pictures have an expiry time and won't load after certain time.
     *
     * @see https://git.new/ThClwMw
     */
    image_source: zod_1.z.string().optional().nullable(),
});
exports.ExtensionContactMergeSchema = zod_1.z.object({
    company: zod_1.z.string().nullish(),
    description: zod_1.z.string().nullish(),
    education: zod_1.z.string().nullish(),
    first_name: zod_1.z.string().nullish(),
    id: zod_1.z.string(),
    image_source: zod_1.z.string().nullish(),
    image_url: zod_1.z.string().nullish(),
    job_title: zod_1.z.string().nullish(),
    last_name: zod_1.z.string().nullish(),
    legacy_location: zod_1.z.string().nullish(),
    email: zod_1.z.string().nullish(),
    facebook: zod_1.z.string().nullish(),
    instagram: zod_1.z.string().nullish(),
    linkedin: zod_1.z.string().nullish(),
    twitter: zod_1.z.string().nullish(),
});
