import ShortUrl from "../models/shorturl.model.js"; // Import model correctly

export const getShortUrl = async (shortCode) => {
    return await ShortUrl.findOne({ short_url: shortCode }, {$inc : {clicks : 1}});
};
