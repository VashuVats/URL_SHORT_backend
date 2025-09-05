import express from "express";
import { nanoid } from "nanoid";
import dotenv from "dotenv";
import connectDB from "./src/config/mongo.config.js";
import shorturl from './src/routes/shorturl.route.js';
import { redirectFromShortUrl } from "./src/controller/shorturl.controller.js";
import { globalErrorHandler } from "./src/utils/errorHandler.js";
import authRoutes from "./src/routes/auth.routes.js"

dotenv.config();

const app = express();

app.use(express.json()); // should come before routes
app.use(express.urlencoded({ extended: true }));

app.use("/api/create", shorturl);
app.use("/a[i/auth" , authRoutes);
app.use("/:id",redirectFromShortUrl);

app.use(globalErrorHandler);


app.listen(3000, () => {
  connectDB();
  console.log("Server is running .........");
});
