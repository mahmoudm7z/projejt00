import mongoose from 'mongoose'

const fileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    originalName: {
      type: String,
      required: true
    },
    fileName: String,
    fileSize: Number,
    fileType: String,
    cloudinaryUrl: String,
    cloudinaryPublicId: String,
    s3Url: String,
    tool: {
      type: String,
      enum: [
        'pdf-to-word',
        'word-to-pdf',
        'pdf-to-jpg',
        'jpg-to-pdf',
        'merge-pdf',
        'split-pdf',
        'compress-pdf',
        'ocr-pdf',
        'watermark-pdf',
        'unlock-pdf',
        'protect-pdf',
        'ai-summarize',
        'chat-pdf',
        'ai-translate',
        'background-remover',
        'image-enhancer',
        'cv-generator',
        'cover-letter-generator'
      ]
    },
    status: {
      type: String,
      enum: ['processing', 'completed', 'failed'],
      default: 'processing'
    },
    downloadCount: {
      type: Number,
      default: 0
    },
    isFavorite: {
      type: Boolean,
      default: false
    },
    isPublic: {
      type: Boolean,
      default: false
    },
    shareUrl: String,
    expiresAt: Date
  },
  { timestamps: true }
)

// Auto-delete files after 30 days
fileSchema.index({ createdAt: 1 }, { expireAfterSeconds: 2592000 })

export default mongoose.model('File', fileSchema)
