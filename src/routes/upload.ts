import express from 'express';
import upload from '../utils/multerConfig.js';

const router = express.Router();

router.post('/upload', upload.single('pdf'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No PDF file uploaded.' });
  }
  res.status(200).json({
    message: 'PDF uploaded successfully!',
    file: req.file,
  });
});

export default router;
