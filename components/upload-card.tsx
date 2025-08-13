"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { motion } from "framer-motion"
import { Upload, FileVideo, X } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

interface UploadCardProps {
  onUpload: (file: File) => void
}

export function UploadCard({ onUpload }: UploadCardProps) {
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file) {
      setSelectedFile(file)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "video/*": [".mp4", ".mov", ".avi", ".mkv", ".webm"],
    },
    maxFiles: 1,
  })

  const handleUpload = async () => {
    if (!selectedFile) return

    setIsUploading(true)
    setUploadProgress(0)

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsUploading(false)
          onUpload(selectedFile)
          setSelectedFile(null)
          return 0
        }
        return prev + 10
      })
    }, 200)
  }

  const removeFile = () => {
    setSelectedFile(null)
    setUploadProgress(0)
  }

  return (
    <Card className="border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors duration-200">
      <CardContent className="p-8">
        {!selectedFile ? (
          <div {...getRootProps()} className="cursor-pointer">
            <input {...getInputProps()} />
            <motion.div className="text-center" whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
              <div
                className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center transition-colors duration-200 ${
                  isDragActive ? "bg-blue-100" : "bg-gray-100"
                }`}
              >
                <Upload
                  className={`w-8 h-8 transition-colors duration-200 ${
                    isDragActive ? "text-blue-600" : "text-gray-400"
                  }`}
                />
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {isDragActive ? "Drop your video here" : "Upload your video"}
              </h3>

              <p className="text-gray-600 mb-4">Drag and drop your video file here, or click to browse</p>

              <p className="text-sm text-gray-500">Supports MP4, MOV, AVI, MKV, WebM (Max 2GB)</p>
            </motion.div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileVideo className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{selectedFile.name}</p>
                  <p className="text-sm text-gray-500">{(selectedFile.size / (1024 * 1024)).toFixed(1)} MB</p>
                </div>
              </div>

              {!isUploading && (
                <Button variant="ghost" size="sm" onClick={removeFile} className="text-gray-400 hover:text-red-500">
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>

            {isUploading && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Uploading...</span>
                  <span className="text-gray-600">{uploadProgress}%</span>
                </div>
                <Progress value={uploadProgress} className="h-2" />
              </div>
            )}

            {!isUploading && (
              <div className="flex space-x-3">
                <Button onClick={handleUpload} className="flex-1">
                  <Upload className="w-4 h-4 mr-2" />
                  Start Processing
                </Button>
                <Button variant="outline" onClick={removeFile}>
                  Cancel
                </Button>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
