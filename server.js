import express from "express";
import cors from "cors";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier";

const app = express();
app.use(cors());

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const upload = multer();

app.get("/", (_, res) => res.json({ ok: true, service: "drnaem-api" }));

app.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "no file" });
    const folder = process.env.CLOUDINARY_FOLDER || "drnaem";
    const resource_type = "auto";
    const result = await new Promise((resolve, reject) => {
      const up = cloudinary.uploader.upload_stream(
        { folder, resource_type },
        (err, r) => (err ? reject(err) : resolve(r))
      );
      streamifier.createReadStream(req.file.buffer).pipe(up);
    });
    res.json({ url: result.secure_url, public_id: result.public_id });
  } catch (e) { res.status(500).json({ error: "upload failed" }); }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("API listening on", PORT));