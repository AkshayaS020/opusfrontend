"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  Search, 
  Filter, 
  Grid3X3, 
  List, 
  MoreHorizontal, 
  Play, 
  Download, 
  Share2, 
  Clock, 
  Video, 
  Eye, 
  Calendar,
  Plus,
  FolderOpen,
  TrendingUp,
  Users,
  ArrowUpRight
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const projects = [
  {
    id: 1,
    title: "Product Demo - Q4 Features",
    description: "Overview of new product features and capabilities",
    status: "Complete",
    duration: "12:34",
    clips: 8,
    views: "2.4K",
    uploadTime: "2 hours ago",
    thumbnail: "/placeholder.jpg",
    tags: ["Product", "Demo", "Features"]
  },
  {
    id: 2,
    title: "Team Meeting - Project Updates",
    description: "Weekly team sync and project status updates",
    status: "Processing",
    duration: "45:12",
    clips: 12,
    views: "1.8K",
    uploadTime: "1 day ago",
    thumbnail: "/placeholder.jpg",
    tags: ["Team", "Meeting", "Updates"]
  },
  {
    id: 3,
    title: "Customer Success Story - TechCorp",
    description: "Case study featuring successful client implementation",
    status: "Complete",
    duration: "23:45",
    clips: 6,
    views: "3.2K",
    uploadTime: "3 days ago",
    thumbnail: "/placeholder.jpg",
    tags: ["Customer", "Success", "Case Study"]
  },
  {
    id: 4,
    title: "Technical Deep Dive - API Integration",
    description: "Detailed walkthrough of API integration process",
    status: "Queued",
    duration: "18:22",
    clips: 4,
    views: "956",
    uploadTime: "5 days ago",
    thumbnail: "/placeholder.jpg",
    tags: ["Technical", "API", "Integration"]
  },
  {
    id: 5,
    title: "Marketing Webinar Recording",
    description: "Q4 marketing strategy and campaign overview",
    status: "Complete",
    duration: "52:18",
    clips: 15,
    views: "4.1K",
    uploadTime: "1 week ago",
    thumbnail: "/placeholder.jpg",
    tags: ["Marketing", "Webinar", "Strategy"]
  },
  {
    id: 6,
    title: "Sales Training Session",
    description: "New sales techniques and best practices training",
    status: "Processing",
    duration: "38:45",
    clips: 10,
    views: "1.2K",
    uploadTime: "1 week ago",
    thumbnail: "/placeholder.jpg",
    tags: ["Sales", "Training", "Best Practices"]
  }
]

const projectStats = [
  {
    title: "Total Projects",
    value: "24",
    change: "+12%",
    changeType: "positive",
    icon: FolderOpen,
    color: "text-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-950"
  },
  {
    title: "Active Processing",
    value: "3",
    change: "-2",
    changeType: "negative",
    icon: Clock,
    color: "text-orange-600",
    bgColor: "bg-orange-50 dark:bg-orange-950"
  },
  {
    title: "Total Views",
    value: "13.8K",
    change: "+8.5%",
    changeType: "positive",
    icon: Eye,
    color: "text-green-600",
    bgColor: "bg-green-50 dark:bg-green-950"
  },
  {
    title: "Team Members",
    value: "8",
    change: "+1",
    changeType: "positive",
    icon: Users,
    color: "text-purple-600",
    bgColor: "bg-purple-50 dark:bg-purple-950"
  }
]

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
          <p className="text-muted-foreground">
            Manage and organize your video projects and clips.
          </p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {projectStats.map((stat) => (
          <Card key={stat.title} className="border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <div className="flex items-center mt-1">
                    <ArrowUpRight className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-green-600 ml-1">{stat.change}</span>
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

      {/* Filters and Search */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search projects..."
              className="pl-9 w-80"
            />
          </div>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <List className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm">
            <Grid3X3 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.id} className="group cursor-pointer hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
            <CardContent className="p-0">
              {/* Thumbnail */}
              <div className="relative aspect-video bg-muted rounded-t-lg overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <Play className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="absolute top-3 right-3">
                  <Badge variant={
                    project.status === "Complete" ? "default" :
                    project.status === "Processing" ? "secondary" : "outline"
                  } className="text-xs">
                    {project.status}
                  </Badge>
                </div>
                <div className="absolute bottom-3 left-3">
                  <div className="flex items-center space-x-2 text-white text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{project.duration}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg truncate group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                      {project.description}
                    </p>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Play className="w-4 h-4 mr-2" />
                        Play
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Share2 className="w-4 h-4 mr-2" />
                        Share
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                {/* Metadata */}
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center">
                      <Video className="w-4 h-4 mr-1" />
                      {project.clips} clips
                    </span>
                    <span className="flex items-center">
                      <Eye className="w-4 h-4 mr-1" />
                      {project.views} views
                    </span>
                  </div>
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {project.uploadTime}
                  </span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {projects.length === 0 && (
        <Card className="border-0 shadow-sm">
          <CardContent className="p-12 text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <FolderOpen className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No projects yet</h3>
            <p className="text-muted-foreground mb-4">
              Get started by creating your first video project.
            </p>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Create Project
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
