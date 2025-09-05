import { nanoid } from "nanoid";
import { generateNanoId } from "../utils/helper.js";
import { createShortUrlService } from "../services/shorturl.services.js";
import { getShortUrl } from "../dao/short_url.js";
import { AppError, BadRequestError } from "../utils/errorHandler.js";

export const createShortUrl = async (req, res, next) => {
  try {
    const { url } = req.body;

    if (!url) {
      return next(new BadRequestError("Short Url not found"));
    }

    const shortUrl = await createShortUrlService(url);
    res.send(`${process.env.APP_URL}${shortUrl}`);
  } catch (error) {
    next(new AppError(error.message, 500));
  }
};

export const redirectFromShortUrl = async (req, res) => {
  try {
    const { id } = req.params;
    const urlDoc = await getShortUrl(id);

    if (!urlDoc) {
      return next(new AppError("Short Url not found", 404));
    }

    res.redirect(urlDoc.full_url);
  } catch (error) {
    next(new AppError(error.message, 500));
  }
};
