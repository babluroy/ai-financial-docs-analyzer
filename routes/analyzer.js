import express from 'express'
import { queryDocs, uploadFile } from '../controllers/analyzer.js';
import multer from "multer";
const router = express.Router();
const upload = multer({ dest: "uploads/" }); // temp folder

// router.post("/upload", uploadFile)
router.post("/upload", upload.single("file"), uploadFile);
router.post("/analyze", queryDocs)

export default router;