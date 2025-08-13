"use client"

import { motion } from "framer-motion"
import { Play, Download, Eye } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface Clip {
  id: string
  title: string
  duration: string
  thumbnail: string
}

interface VideoCardProps {
  clip: Clip
}

export function VideoCard({ clip }: VideoCardProps) {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Card className="overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
        <div className="relative group">
          <img src={clip.thumbnail || "/placeholder.svg"} alt={clip.title} className="w-full h-32 object-cover" />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 flex items-center justify-center">
            <motion.div initial={{ scale: 0 }} whileHover={{ scale: 1 }} transition={{ duration: 0.2 }}>
              <Link href={`/clip/${clip.id}`}>
                <Button size="sm" className="rounded-full">
                  <Play className="w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
          </div>
          <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
            {clip.duration}
          </div>
        </div>

        <CardContent className="p-4">
          <h4 className="font-medium text-gray-900 mb-3 line-clamp-2">{clip.title}</h4>

          <div className="flex space-x-2">
            <Link href={`/clip/${clip.id}`} className="flex-1">
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                <Eye className="w-4 h-4 mr-2" />
                View
              </Button>
            </Link>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
