import express from 'express'
import multer from 'multer'
import { authenticate } from '../middleware/auth.js'

const router = express.Router()
const upload = multer({ limits: { fileSize: 500 * 1024 * 1024 } }) // 500MB

// Upload file
router.post('/', authenticate, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file provided' })
    }

    // TODO: Upload to Cloudinary or S3
    res.json({
      message: 'File uploaded successfully',
      file: {
        name: req.file.originalname,
        size: req.file.size,
        type: req.file.mimetype
      }
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
