"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  BarChart3,
  TrendingUp,
  Users,
  Video,
  Clock,
  Download,
  Upload,
  Play,
  Eye,
  Heart,
  Share2,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Filter,
  Search,
  MoreHorizontal
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const data = [
  { name: 'Jan', views: 4000, clips: 2400, engagement: 2400 },
  { name: 'Feb', views: 3000, clips: 1398, engagement: 2210 },
  { name: 'Mar', views: 2000, clips: 9800, engagement: 2290 },
  { name: 'Apr', views: 2780, clips: 3908, engagement: 2000 },
  { name: 'May', views: 1890, clips: 4800, engagement: 2181 },
  { name: 'Jun', views: 2390, clips: 3800, engagement: 2500 },
]

const recentActivity = [
  { id: 1, title: "Podcast Episode #42", status: "Processing", progress: 85, time: "2 min ago", type: "video" },
  { id: 2, title: "Webinar Highlights", status: "Complete", progress: 100, time: "1 hour ago", type: "clip" },
  { id: 3, title: "Product Demo", status: "Queued", progress: 0, time: "3 hours ago", type: "video" },
  { id: 4, title: "Team Meeting", status: "Complete", progress: 100, time: "1 day ago", type: "clip" },
]

const stats = [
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
    title: "Clips Created",
    value: "1,247",
    change: "+8.2%",
    changeType: "positive",
    icon: Video,
    color: "text-green-600",
    bgColor: "bg-green-50 dark:bg-green-950"
  },
  {
    title: "Processing Time",
    value: "2.3s",
    change: "-15.3%",
    changeType: "positive",
    icon: Clock,
    color: "text-purple-600",
    bgColor: "bg-purple-50 dark:bg-purple-950"
  },
  {
    title: "Active Users",
    value: "892",
    change: "+5.7%",
    changeType: "positive",
    icon: Users,
    color: "text-orange-600",
    bgColor: "bg-orange-50 dark:bg-orange-950"
  }
]

const quickActions = [
  {
    title: "Upload Video",
    description: "Start a new project",
    icon: Upload,
    color: "text-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-950",
    href: "/dashboard/projects"
  },
  {
    title: "View Projects",
    description: "Manage your clips",
    icon: Play,
    color: "text-green-600",
    bgColor: "bg-green-50 dark:bg-green-950",
    href: "/dashboard/projects"
  },
  {
    title: "Analytics",
    description: "View detailed stats",
    icon: BarChart3,
    color: "text-purple-600",
    bgColor: "bg-purple-50 dark:bg-purple-950",
    href: "/dashboard/analytics"
  }
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening with your projects today.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button size="sm">
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <div className="flex items-center mt-1">
                    {stat.changeType === "positive" ? (
                      <ArrowUpRight className="w-4 h-4 text-green-600" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 text-red-600" />
                    )}
                    <span className={`text-sm ml-1 ${
                      stat.changeType === "positive" ? "text-green-600" : "text-red-600"
                    }`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Views Chart */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Views Over Time</CardTitle>
                <CardDescription>Your video views for the last 6 months</CardDescription>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Export Data</DropdownMenuItem>
                  <DropdownMenuItem>View Details</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex items-center justify-center bg-muted/20 rounded-lg">
              <div className="text-center">
                <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Views trend chart</p>
                <p className="text-sm text-muted-foreground">Interactive visualization coming soon</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Engagement Chart */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Engagement Metrics</CardTitle>
                <CardDescription>Clips created vs engagement rates</CardDescription>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Export Data</DropdownMenuItem>
                  <DropdownMenuItem>View Details</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex items-center justify-center bg-muted/20 rounded-lg">
              <div className="text-center">
                <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Engagement metrics</p>
                <p className="text-sm text-muted-foreground">Interactive visualization coming soon</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Activity */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Recent Activity</CardTitle>
                <CardDescription>Your latest video processing jobs</CardDescription>
              </div>
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/20 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      activity.type === 'video' ? 'bg-blue-50 dark:bg-blue-950' : 'bg-green-50 dark:bg-green-950'
                    }`}>
                      {activity.type === 'video' ? (
                        <Video className="w-5 h-5 text-blue-600" />
                      ) : (
                        <Play className="w-5 h-5 text-green-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{activity.title}</p>
                      <p className="text-sm text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-32">
                      <Progress value={activity.progress} className="h-2" />
                    </div>
                    <Badge variant={
                      activity.status === "Complete" ? "default" :
                      activity.status === "Processing" ? "secondary" : "outline"
                    }>
                      {activity.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Quick Actions</CardTitle>
            <CardDescription>Get started with common tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {quickActions.map((action) => (
                <div key={action.title} className="group cursor-pointer">
                  <div className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-muted/20 transition-colors">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${action.bgColor}`}>
                      <action.icon className={`w-6 h-6 ${action.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold group-hover:text-primary transition-colors">{action.title}</h3>
                      <p className="text-sm text-muted-foreground">{action.description}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Summary */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Performance Summary</CardTitle>
              <CardDescription>Key metrics for this month</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <Calendar className="w-4 h-4 mr-2" />
              This Month
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">2.4M</div>
              <div className="text-sm text-muted-foreground">Total Views</div>
              <div className="flex items-center justify-center mt-1">
                <ArrowUpRight className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-600 ml-1">+12.5%</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">1,247</div>
              <div className="text-sm text-muted-foreground">Clips Created</div>
              <div className="flex items-center justify-center mt-1">
                <ArrowUpRight className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-600 ml-1">+8.2%</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">892</div>
              <div className="text-sm text-muted-foreground">Active Users</div>
              <div className="flex items-center justify-center mt-1">
                <ArrowUpRight className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-600 ml-1">+5.7%</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
