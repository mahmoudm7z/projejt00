import express from 'express'
import { authenticate } from '../middleware/auth.js'
import Payment from '../models/Payment.js'

const router = express.Router()

// Get pricing plans
router.get('/plans', (req, res) => {
  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: 0,
      features: ['Limited conversions', '5GB storage', 'Ads', 'Basic PDF tools']
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 9.99,
      billingPeriod: 'monthly',
      features: ['Unlimited conversions', 'Unlimited storage', 'No ads', 'All PDF tools', 'AI features']
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 29.99,
      billingPeriod: 'monthly',
      features: ['API access', 'Priority support', 'Advanced analytics', 'Custom integration']
    }
  ]
  res.json(plans)
})

// Create payment
router.post('/create', authenticate, async (req, res) => {
  try {
    const { plan, paymentMethod } = req.body

    const payment = new Payment({
      userId: req.user.id,
      plan,
      paymentMethod,
      amount: plan === 'premium' ? 9.99 : 29.99,
      status: 'pending',
      orderId: `ORD-${Date.now()}`
    })

    await payment.save()

    res.json({
      message: 'Payment initiated',
      payment: {
        orderId: payment.orderId,
        status: payment.status
      }
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get payment history
router.get('/history', authenticate, async (req, res) => {
  try {
    const payments = await Payment.find({ userId: req.user.id }).sort({ createdAt: -1 })
    res.json(payments)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
