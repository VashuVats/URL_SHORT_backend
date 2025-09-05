import { generateNanoId } from "../utils/helper.js";
import ShortUrl from "../models/shorturl.model.js"; // Import your Mongoose model

export const createShortUrlService = async (url) => {
  const shortCode = generateNanoId(7); // unique short code

  const newUrl = new ShortUrl({
    full_url: url,
    short_url: shortCode,
  });

  await newUrl.save(); // await ensures it's saved before returning
  return shortCode;
};
