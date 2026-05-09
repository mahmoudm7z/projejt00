import mongoose from 'mongoose'

const paymentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    orderId: {
      type: String,
      unique: true,
      required: true
    },
    amount: {
      type: Number,
      required: true
    },
    currency: {
      type: String,
      default: 'USD'
    },
    plan: {
      type: String,
      enum: ['premium', 'enterprise'],
      required: true
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded'],
      default: 'pending'
    },
    paymentMethod: {
      type: String,
      enum: ['stripe', 'paypal', 'instapay', 'vodafone', 'orange', 'etisalat', 'fawry'],
      required: true
    },
    transactionId: String,
    stripePaymentIntentId: String,
    invoiceUrl: String,
    receiptUrl: String,
    externalReference: String,
    metadata: mongoose.Schema.Types.Mixed
  },
  { timestamps: true }
)

export default mongoose.model('Payment', paymentSchema)
