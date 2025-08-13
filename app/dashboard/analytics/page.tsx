"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Video, 
  Clock, 
  Eye,
  Heart,
  Share2,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  Download,
  Filter
} from "lucide-react"

const performanceData = [
  { name: 'Jan', views: 4000, engagement: 2400 },
  { name: 'Feb', views: 3000, engagement: 1398 },
  { name: 'Mar', views: 2000, engagement: 9800 },
  { name: 'Apr', views: 2780, engagement: 3908 },
  { name: 'May', views: 1890, engagement: 4800 },
  { name: 'Jun', views: 2390, engagement: 3800 },
]

const metrics = [
  {
    title: "Total Views",
    value: "2.4M",
    change: "+12.5%",
    changeType: "positive",
    icon: Eye,
    color: "text-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-950"
  },
  {
    title: "Engagement Rate",
    value: "8.9%",
    change: "+2.1%",
    changeType: "positive",
    icon: Heart,
    color: "text-green-600",
    bgColor: "bg-green-50 dark:bg-green-950"
  },
  {
    title: "Share Rate",
    value: "3.2%",
    change: "-0.5%",
    changeType: "negative",
    icon: Share2,
    color: "text-purple-600",
    bgColor: "bg-purple-50 dark:bg-purple-950"
  },
  {
    title: "Avg. Watch Time",
    value: "4m 32s",
    change: "+18s",
    changeType: "positive",
    icon: Clock,
    color: "text-orange-600",
    bgColor: "bg-orange-50 dark:bg-orange-950"
  }
]

const topVideos = [
  {
    id: 1,
    title: "Product Demo - Q4 Features",
    views: "124K",
    engagement: "12.4%",
    watchTime: "3m 45s",
    thumbnail: "/placeholder.jpg"
  },
  {
    id: 2,
    title: "Team Meeting Highlights",
    views: "89K",
    engagement: "8.9%",
    watchTime: "2m 12s",
    thumbnail: "/placeholder.jpg"
  },
  {
    id: 3,
    title: "Customer Success Story",
    views: "67K",
    engagement: "15.2%",
    watchTime: "4m 18s",
    thumbnail: "/placeholder.jpg"
  },
  {
    id: 4,
    title: "Technical Deep Dive",
    views: "45K",
    engagement: "6.7%",
    watchTime: "5m 32s",
    thumbnail: "/placeholder.jpg"
  }
]

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground">
            Track your video performance and audience engagement.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline">
            <Calendar className="w-4 h-4 mr-2" />
            Last 30 Days
          </Button>
          <Button>
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.title} className="border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
                  <p className="text-2xl font-bold">{metric.value}</p>
                  <div className="flex items-center mt-1">
                    {metric.changeType === "positive" ? (
                      <ArrowUpRight className="w-4 h-4 text-green-600" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 text-red-600" />
                    )}
                    <span className={`text-sm ml-1 ${
                      metric.changeType === "positive" ? "text-green-600" : "text-red-600"
                    }`}>
                      {metric.change}
                    </span>
                  </div>
                </div>
                <div className={`p-3 rounded-lg ${metric.bgColor}`}>
                  <metric.icon className={`w-6 h-6 ${metric.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Performance Chart */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Performance Over Time</CardTitle>
            <CardDescription>Views and engagement trends</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex items-center justify-center bg-muted/20 rounded-lg">
              <div className="text-center">
                <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Chart visualization</p>
                <p className="text-sm text-muted-foreground">Interactive charts coming soon</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Engagement Chart */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Engagement Breakdown</CardTitle>
            <CardDescription>How viewers interact with your content</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex items-center justify-center bg-muted/20 rounded-lg">
              <div className="text-center">
                <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Engagement metrics</p>
                <p className="text-sm text-muted-foreground">Detailed analytics coming soon</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Performing Content */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle>Top Performing Content</CardTitle>
          <CardDescription>Your best performing videos this month</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topVideos.map((video) => (
              <div key={video.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/20 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-12 bg-muted rounded-lg flex items-center justify-center">
                    <Video className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium">{video.title}</p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>{video.views} views</span>
                      <span>{video.engagement} engagement</span>
                      <span>{video.watchTime} avg. watch time</span>
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <TrendingUp className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
