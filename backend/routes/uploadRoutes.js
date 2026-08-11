import express from "express";
import multer from "multer";
import path from "path";
import { protect, admin } from "../middleware/authMiddleware.js";

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "uploads/");
  },
  filename(req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname.replace(/\s+/g, "-")}`);
  },
});

function checkFileType(file, cb) {
  const allowed = /jpe?g|png|webp/;
  const ext = allowed.test(path.extname(file.originalname).toLowerCase());
  const mime = allowed.test(file.mimetype);
  if (ext && mime) return cb(null, true);
  cb(new Error("Only image files (jpg, jpeg, png, webp) are allowed"));
}

const upload = multer({ storage, fileFilter: (req, file, cb) => checkFileType(file, cb) });

const router = express.Router();
router.post("/", protect, admin, upload.single("image"), (req, res) => {
  // Return an absolute URL so it still resolves correctly when the frontend
  // (e.g. Vercel) and backend (e.g. Railway) are on different domains.
  const url = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
  res.json({ url });
});

export default router;
