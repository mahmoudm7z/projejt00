'use client'

import { useState, useCallback } from 'react'
import { useLocaleStore } from '@/store/useLocaleStore'
import { Upload, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DragDropUploadProps {
  onFilesSelected?: (files: File[]) => void
  acceptedFormats?: string[]
  maxFileSize?: number
  maxFiles?: number
}

export default function DragDropUpload({
  onFilesSelected,
  acceptedFormats = ['pdf', 'doc', 'docx', 'jpg', 'png'],
  maxFileSize = 500 * 1024 * 1024, // 500MB
  maxFiles = 10
}: DragDropUploadProps) {
  const { locale } = useLocaleStore()
  const [isDragging, setIsDragging] = useState(false)
  const [files, setFiles] = useState<File[]>([])

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback(() => {
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)

    const droppedFiles = Array.from(e.dataTransfer.files)
    processFiles(droppedFiles)
  }, [])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || [])
    processFiles(selectedFiles)
  }, [])

  const processFiles = (newFiles: File[]) => {
    const validFiles = newFiles.filter((file) => {
      const ext = file.name.split('.').pop()?.toLowerCase()
      return ext && acceptedFormats.includes(ext) && file.size <= maxFileSize
    })

    if (validFiles.length + files.length <= maxFiles) {
      setFiles([...files, ...validFiles])
      onFilesSelected?.([...files, ...validFiles])
    }
  }

  const removeFile = (index: number) => {
    const updated = files.filter((_, i) => i !== index)
    setFiles(updated)
    onFilesSelected?.(updated)
  }

  return (
    <div className="space-y-4">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          'rounded-3xl border-2 border-dashed p-8 text-center transition',
          isDragging ? 'border-brand-500 bg-brand-50' : 'border-slate-200 bg-slate-50'
        )}
      >
        <Upload className="mx-auto h-12 w-12 text-slate-400" />
        <h3 className="mt-4 text-lg font-semibold text-slate-900">
          {locale === 'en' ? 'Drop files here to upload' : 'أسقط الملفات هنا للتحميل'}
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          {locale === 'en' ? 'or' : 'أو'}{' '}
          <label className="cursor-pointer font-semibold text-brand-600 hover:text-brand-700">
            browse
            <input
              type="file"
              multiple
              accept={acceptedFormats.map((f) => `.${f}`).join(',')}
              onChange={handleFileSelect}
              className="hidden"
            />
          </label>
        </p>
        <p className="mt-2 text-xs text-slate-500">
          {locale === 'en'
            ? `Max ${maxFiles} files, ${Math.floor(maxFileSize / 1024 / 1024)}MB each`
            : `الحد الأقصى ${maxFiles} ملفات، ${Math.floor(maxFileSize / 1024 / 1024)}MB لكل واحد`}
        </p>
      </div>

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file, index) => (
            <div key={index} className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📄</span>
                <div className="text-sm">
                  <p className="font-medium text-slate-900">{file.name}</p>
                  <p className="text-slate-600">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
              </div>
              <button
                onClick={() => removeFile(index)}
                className="rounded-lg hover:bg-red-50 p-2 text-red-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
