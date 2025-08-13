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
  Download, 
  Share2, 
  FileText, 
  FileVideo, 
  FileImage, 
  FileAudio,
  File,
  Upload,
  FolderOpen,
  Calendar,
  User,
  Eye,
  Clock,
  Star,
  Trash2,
  Edit,
  Copy
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const documents = [
  {
    id: 1,
    name: "Product Requirements Document",
    type: "pdf",
    size: "2.4 MB",
    lastModified: "2 hours ago",
    author: "Sarah Johnson",
    views: 45,
    starred: true,
    category: "Product",
    description: "Comprehensive product requirements and specifications"
  },
  {
    id: 2,
    name: "Q4 Marketing Strategy",
    type: "docx",
    size: "1.8 MB",
    lastModified: "1 day ago",
    author: "David Kim",
    views: 32,
    starred: false,
    category: "Marketing",
    description: "Marketing strategy and campaign planning for Q4"
  },
  {
    id: 3,
    name: "User Research Report",
    type: "pdf",
    size: "5.2 MB",
    lastModified: "3 days ago",
    author: "Emily Rodriguez",
    views: 67,
    starred: true,
    category: "Research",
    description: "User research findings and insights"
  },
  {
    id: 4,
    name: "Technical Architecture",
    type: "md",
    size: "856 KB",
    lastModified: "1 week ago",
    author: "Michael Chen",
    views: 28,
    starred: false,
    category: "Technical",
    description: "System architecture and technical specifications"
  },
  {
    id: 5,
    name: "Brand Guidelines",
    type: "pdf",
    size: "3.1 MB",
    lastModified: "2 weeks ago",
    author: "Emily Rodriguez",
    views: 89,
    starred: true,
    category: "Design",
    description: "Brand identity and design guidelines"
  },
  {
    id: 6,
    name: "API Documentation",
    type: "md",
    size: "1.2 MB",
    lastModified: "1 week ago",
    author: "Alex Martinez",
    views: 156,
    starred: false,
    category: "Technical",
    description: "API endpoints and integration guide"
  },
  {
    id: 7,
    name: "Financial Report Q3",
    type: "xlsx",
    size: "4.7 MB",
    lastModified: "3 weeks ago",
    author: "Lisa Thompson",
    views: 23,
    starred: false,
    category: "Finance",
    description: "Quarterly financial analysis and reporting"
  },
  {
    id: 8,
    name: "Customer Feedback Summary",
    type: "pdf",
    size: "1.5 MB",
    lastModified: "4 days ago",
    author: "Sarah Johnson",
    views: 41,
    starred: true,
    category: "Customer",
    description: "Customer feedback analysis and insights"
  }
]

const documentStats = [
  {
    title: "Total Documents",
    value: "156",
    change: "+12",
    changeType: "positive",
    icon: FileText,
    color: "text-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-950"
  },
  {
    title: "Storage Used",
    value: "2.4 GB",
    change: "+0.3 GB",
    changeType: "positive",
    icon: FolderOpen,
    color: "text-green-600",
    bgColor: "bg-green-50 dark:bg-green-950"
  },
  {
    title: "Recent Views",
    value: "1,247",
    change: "+89",
    changeType: "positive",
    icon: Eye,
    color: "text-purple-600",
    bgColor: "bg-purple-50 dark:bg-purple-950"
  },
  {
    title: "Shared Files",
    value: "23",
    change: "+5",
    changeType: "positive",
    icon: Share2,
    color: "text-orange-600",
    bgColor: "bg-orange-50 dark:bg-orange-950"
  }
]

const categories = ["All", "Product", "Marketing", "Technical", "Design", "Finance", "Research", "Customer"]

const getFileIcon = (type: string) => {
  switch (type) {
    case 'pdf': return FileText
    case 'docx': return FileText
    case 'xlsx': return FileText
    case 'md': return FileText
    case 'mp4': return FileVideo
    case 'jpg': return FileImage
    case 'png': return FileImage
    case 'mp3': return FileAudio
    default: return File
  }
}

const getFileColor = (type: string) => {
  switch (type) {
    case 'pdf': return 'text-red-600'
    case 'docx': return 'text-blue-600'
    case 'xlsx': return 'text-green-600'
    case 'md': return 'text-purple-600'
    case 'mp4': return 'text-orange-600'
    case 'jpg': return 'text-pink-600'
    case 'png': return 'text-pink-600'
    case 'mp3': return 'text-indigo-600'
    default: return 'text-gray-600'
  }
}

export default function DocumentsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Documents</h1>
          <p className="text-muted-foreground">
            Manage and organize your files and documents.
          </p>
        </div>
        <Button>
          <Upload className="w-4 h-4 mr-2" />
          Upload Document
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {documentStats.map((stat) => (
          <Card key={stat.title} className="border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <div className="flex items-center mt-1">
                    <span className="text-sm text-green-600">+{stat.change}</span>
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
              placeholder="Search documents..."
              className="pl-9 w-80"
            />
          </div>
          <div className="flex items-center space-x-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                size="sm"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <List className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm">
            <Grid3X3 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {documents.map((doc) => {
          const FileIcon = getFileIcon(doc.type)
          const fileColor = getFileColor(doc.type)
          
          return (
            <Card key={doc.id} className="group cursor-pointer hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
              <CardContent className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center bg-muted/50`}>
                      <FileIcon className={`w-6 h-6 ${fileColor}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate group-hover:text-primary transition-colors">
                        {doc.name}
                      </h3>
                      <p className="text-sm text-muted-foreground truncate">{doc.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    {doc.starred && (
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    )}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Share2 className="w-4 h-4 mr-2" />
                          Share
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Copy className="w-4 h-4 mr-2" />
                          Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                {/* Metadata */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      {doc.author}
                    </span>
                    <span className="flex items-center">
                      <Eye className="w-4 h-4 mr-1" />
                      {doc.views} views
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{doc.size}</span>
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {doc.lastModified}
                    </span>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-xs">
                    {doc.category}
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Share2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Empty State */}
      {documents.length === 0 && (
        <Card className="border-0 shadow-sm">
          <CardContent className="p-12 text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No documents yet</h3>
            <p className="text-muted-foreground mb-4">
              Upload your first document to get started.
            </p>
            <Button>
              <Upload className="w-4 h-4 mr-2" />
              Upload Document
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
