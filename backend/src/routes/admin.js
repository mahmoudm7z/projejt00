import express from 'express'
import { authenticate, authorize } from '../middleware/auth.js'
import User from '../models/User.js'
import File from '../models/File.js'
import Payment from '../models/Payment.js'

const router = express.Router()

// Get dashboard stats
router.get('/stats', authenticate, authorize('admin'), async (req, res) => {
  try {
    const userCount = await User.countDocuments()
    const fileCount = await File.countDocuments()
    const totalRevenue = await Payment.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ])
    const activeUsers = await User.countDocuments({ 'subscription.status': 'active' })

    res.json({
      userCount,
      fileCount,
      totalRevenue: totalRevenue[0]?.total || 0,
      activeUsers
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get all users
router.get('/users', authenticate, authorize('admin'), async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 })
    res.json(users)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get all payments
router.get('/payments', authenticate, authorize('admin'), async (req, res) => {
  try {
    const payments = await Payment.find().populate('userId').sort({ createdAt: -1 })
    res.json(payments)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get analytics
router.get('/analytics', authenticate, authorize('admin'), async (req, res) => {
  try {
    const dailyUsers = await User.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ])

    res.json({ dailyUsers })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
