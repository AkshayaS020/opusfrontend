"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Download, Share2, ArrowLeft, Play, Pause, Volume2, VolumeX, Maximize } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import Link from "next/link"
import { Navbar } from "@/components/navbar"

// Mock clip data
const mockClip = {
  id: "c1",
  title: "Key Insights from Marketing Webinar",
  duration: "2:15",
  videoUrl: "/modern-video-player.png",
  captions: [
    { time: "0:00", text: "Welcome everyone to today's marketing insights session" },
    { time: "0:15", text: "We'll be covering three key strategies that have proven successful" },
    { time: "0:30", text: "First, let's talk about customer engagement metrics" },
    { time: "0:45", text: "The data shows a 40% increase in conversion rates" },
    { time: "1:00", text: "This is particularly important for B2B companies" },
    { time: "1:15", text: "Moving on to our second strategy - content personalization" },
    { time: "1:30", text: "Personalized content performs 60% better than generic content" },
    { time: "1:45", text: "Finally, let's discuss automation and its impact" },
    { time: "2:00", text: "Automation has reduced our response time by 75%" },
  ],
}

export default function ClipViewer({ params }: { params: { id: string } }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState([75])

  const togglePlay = () => setIsPlaying(!isPlaying)
  const toggleMute = () => setIsMuted(!isMuted)

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: mockClip.title,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
    }
  }

  const handleDownload = () => {
    // Mock download functionality
    const link = document.createElement("a")
    link.href = mockClip.videoUrl
    link.download = `${mockClip.title}.mp4`
    link.click()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{mockClip.title}</h1>
                <p className="text-gray-600">Duration: {mockClip.duration}</p>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleShare}>
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button onClick={handleDownload}>
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Video Player */}
            <div className="lg:col-span-2">
              <Card className="overflow-hidden">
                <div className="relative bg-black aspect-video">
                  <img
                    src={mockClip.videoUrl || "/placeholder.svg"}
                    alt="Video thumbnail"
                    className="w-full h-full object-cover"
                  />

                  {/* Video Controls Overlay */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-30 transition-all duration-200 flex items-center justify-center group">
                    <Button
                      size="lg"
                      onClick={togglePlay}
                      className="rounded-full w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8" />}
                    </Button>
                  </div>

                  {/* Bottom Controls */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                    <div className="flex items-center space-x-4 text-white">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={togglePlay}
                        className="text-white hover:bg-white hover:bg-opacity-20"
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </Button>

                      <div className="flex-1">
                        <Slider
                          value={[currentTime]}
                          onValueChange={(value) => setCurrentTime(value[0])}
                          max={135} // 2:15 in seconds
                          step={1}
                          className="w-full"
                        />
                      </div>

                      <span className="text-sm">0:00 / 2:15</span>

                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={toggleMute}
                          className="text-white hover:bg-white hover:bg-opacity-20"
                        >
                          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                        </Button>

                        <div className="w-20">
                          <Slider value={volume} onValueChange={setVolume} max={100} step={1} />
                        </div>

                        <Button variant="ghost" size="sm" className="text-white hover:bg-white hover:bg-opacity-20">
                          <Maximize className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Captions Panel */}
            <div className="lg:col-span-1">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Captions</h3>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {mockClip.captions.map((caption, index) => (
                      <motion.div
                        key={index}
                        className="flex space-x-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors duration-200"
                        whileHover={{ x: 4 }}
                        onClick={() =>
                          setCurrentTime(
                            Number.parseInt(caption.time.split(":")[0]) * 60 +
                              Number.parseInt(caption.time.split(":")[1]),
                          )
                        }
                      >
                        <span className="text-sm font-mono text-blue-600 min-w-[40px]">{caption.time}</span>
                        <p className="text-sm text-gray-700 leading-relaxed">{caption.text}</p>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
