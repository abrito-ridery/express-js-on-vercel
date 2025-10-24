// import express from 'express';
// import upload from '../utils/multerConfig.js';

// const router = express.Router();

// router.post('/upload', upload.single('pdf'), (req, res) => {
//   if (!req.file) {
//     return res.status(400).json({ error: 'No PDF file uploaded.' });
//   }
//   res.status(200).json({
//     message: 'PDF uploaded successfully!',
//     file: req.file,
//   });
// });

// export default router;

import express from 'express';
import Busboy from 'busboy';
import { uploadToVercelBlob } from '../utils/blob.js';

const router = express.Router();

router.post('/upload', async (req, res) => {
  const busboy = Busboy({ headers: req.headers });
  let fileBuffer = Buffer.from('');
  let filename = '';
  let mimeType = '';

  busboy.on('file', (fieldname, file, info) => {
    const { filename: fn, mimeType: mt } = info;
    filename = fn;
    mimeType = mt || 'application/octet-stream';

    file.on('data', (data) => {
      fileBuffer = Buffer.concat([fileBuffer, data]);
    });

    file.on('end', async () => {
      try {
        if (mimeType !== 'application/pdf') {
          return res.status(400).json({ error: 'Only PDF files are allowed!' });
        }

        const blob = await uploadToVercelBlob(fileBuffer, filename, mimeType);
        res.status(200).json({
          message: 'PDF uploaded successfully!',
          url: blob.url,
          path: blob.pathname,
        });
      } catch (error) {
        res.status(500).json({ error: 'Failed to upload file.' });
      }
    });
  });

  busboy.on('error', (err) => {
    res.status(500).json({ error: err });
  });

  req.pipe(busboy);
});

export default router;