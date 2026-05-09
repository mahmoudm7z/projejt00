import express from 'express'
import { authenticate } from '../middleware/auth.js'
import User from '../models/User.js'
import File from '../models/File.js'

const router = express.Router()

// Get user profile
router.get('/profile', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
    res.json(user)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Update user profile
router.put('/profile', authenticate, async (req, res) => {
  try {
    const { username, profileImage } = req.body
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { username, profileImage },
      { new: true }
    )
    res.json(user)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get user files
router.get('/files', authenticate, async (req, res) => {
  try {
    const files = await File.find({ userId: req.user.id }).sort({ createdAt: -1 })
    res.json(files)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get user file history
router.get('/history', authenticate, async (req, res) => {
  try {
    const files = await File.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(20)
    res.json(files)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get storage info
router.get('/storage', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
    res.json({
      used: user.storage.used,
      limit: user.storage.limit,
      percentage: (user.storage.used / user.storage.limit) * 100
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get subscription info
router.get('/subscription', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
    res.json(user.subscription)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
