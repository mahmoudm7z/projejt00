'use client'

import { useNotificationStore } from '@/store/useNotificationStore'
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const iconMap = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
  warning: AlertCircle
}

const colorMap = {
  success: 'bg-green-50 text-green-900',
  error: 'bg-red-50 text-red-900',
  info: 'bg-blue-50 text-blue-900',
  warning: 'bg-yellow-50 text-yellow-900'
}

export default function NotificationContainer() {
  const { notifications, removeNotification } = useNotificationStore()

  return (
    <div className="fixed top-4 right-4 z-50 space-y-3">
      <AnimatePresence>
        {notifications.map((notification) => {
          const Icon = iconMap[notification.type]
          const bgColor = colorMap[notification.type]

          return (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`rounded-lg px-4 py-3 flex items-center gap-3 shadow-lg ${bgColor}`}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              <p className="text-sm font-medium">{notification.message}</p>
              <button
                onClick={() => removeNotification(notification.id)}
                className="ml-auto flex-shrink-0 hover:opacity-70"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
