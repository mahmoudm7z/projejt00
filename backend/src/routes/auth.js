import express from 'express'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const router = express.Router()

// Register
router.post('/register', async (req, res) => {
  try {
    const { username, email, password, confirmPassword } = req.body

    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match' })
    }

    const existingUser = await User.findOne({ $or: [{ email }, { username }] })
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists' })
    }

    const user = new User({ username, email, password })
    await user.save()

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE
    })

    res.status(201).json({
      token,
      user: { id: user._id, username, email, role: user.role }
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email }).select('+password')
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }

    const isPasswordValid = await user.comparePassword(password)
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }

    user.lastLogin = new Date()
    await user.save()

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE
    })

    res.json({
      token,
      user: { id: user._id, username: user.username, email, role: user.role }
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Google OAuth (placeholder)
router.post('/google', async (req, res) => {
  try {
    const { idToken } = req.body
    // Verify Google token and create/update user
    res.json({ message: 'Google login not implemented yet' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GitHub OAuth (placeholder)
router.post('/github', async (req, res) => {
  try {
    const { code } = req.body
    // Exchange code for token and create/update user
    res.json({ message: 'GitHub login not implemented yet' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
