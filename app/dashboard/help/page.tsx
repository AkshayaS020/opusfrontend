"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  Search, 
  BookOpen, 
  MessageCircle, 
  Video, 
  FileText, 
  HelpCircle,
  Mail,
  Phone,
  Clock,
  Star,
  ArrowRight,
  Play,
  Download,
  ExternalLink,
  Zap,
  Users,
  Shield,
  Settings,
  Upload,
  BarChart3,
  Eye
} from "lucide-react"

const helpCategories = [
  {
    title: "Getting Started",
    description: "Learn the basics and set up your account",
    icon: Zap,
    color: "text-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-950",
    articles: 12,
    featured: true
  },
  {
    title: "Video Processing",
    description: "Upload, edit, and manage your videos",
    icon: Upload,
    color: "text-green-600",
    bgColor: "bg-green-50 dark:bg-green-950",
    articles: 18,
    featured: true
  },
  {
    title: "Analytics & Reports",
    description: "Understand your video performance data",
    icon: BarChart3,
    color: "text-purple-600",
    bgColor: "bg-purple-50 dark:bg-purple-950",
    articles: 8,
    featured: false
  },
  {
    title: "Team Collaboration",
    description: "Work together with your team members",
    icon: Users,
    color: "text-orange-600",
    bgColor: "bg-orange-50 dark:bg-orange-950",
    articles: 15,
    featured: false
  },
  {
    title: "Account & Billing",
    description: "Manage your account settings and billing",
    icon: Settings,
    color: "text-indigo-600",
    bgColor: "bg-indigo-50 dark:bg-indigo-950",
    articles: 10,
    featured: false
  },
  {
    title: "Security & Privacy",
    description: "Learn about our security measures",
    icon: Shield,
    color: "text-red-600",
    bgColor: "bg-red-50 dark:bg-red-950",
    articles: 6,
    featured: false
  }
]

const popularArticles = [
  {
    title: "How to upload your first video",
    category: "Getting Started",
    views: 1247,
    rating: 4.8,
    readTime: "3 min read"
  },
  {
    title: "Understanding video processing status",
    category: "Video Processing",
    views: 892,
    rating: 4.6,
    readTime: "5 min read"
  },
  {
    title: "Setting up team permissions",
    category: "Team Collaboration",
    views: 567,
    rating: 4.9,
    readTime: "7 min read"
  },
  {
    title: "Exporting analytics reports",
    category: "Analytics & Reports",
    views: 445,
    rating: 4.7,
    readTime: "4 min read"
  },
  {
    title: "Managing your subscription",
    category: "Account & Billing",
    views: 334,
    rating: 4.5,
    readTime: "6 min read"
  }
]

const supportOptions = [
  {
    title: "Live Chat",
    description: "Get instant help from our support team",
    icon: MessageCircle,
    color: "text-green-600",
    bgColor: "bg-green-50 dark:bg-green-950",
    available: true,
    responseTime: "2-5 minutes"
  },
  {
    title: "Email Support",
    description: "Send us a detailed message",
    icon: Mail,
    color: "text-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-950",
    available: true,
    responseTime: "24 hours"
  },
  {
    title: "Phone Support",
    description: "Speak directly with our team",
    icon: Phone,
    color: "text-purple-600",
    bgColor: "bg-purple-50 dark:bg-purple-950",
    available: true,
    responseTime: "Immediate"
  },
  {
    title: "Video Tutorials",
    description: "Watch step-by-step guides",
    icon: Video,
    color: "text-orange-600",
    bgColor: "bg-orange-50 dark:bg-orange-950",
    available: true,
    responseTime: "On-demand"
  }
]

export default function HelpPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight">Help & Support</h1>
        <p className="text-muted-foreground mt-2">
          Find answers to your questions and get the support you need.
        </p>
      </div>

      {/* Search */}
      <div className="max-w-2xl mx-auto">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search for help articles, tutorials, or contact support..."
            className="pl-10 h-12 text-lg"
          />
        </div>
      </div>

      {/* Support Options */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {supportOptions.map((option) => (
          <Card key={option.title} className="border-0 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3 mb-3">
                <div className={`p-2 rounded-lg ${option.bgColor}`}>
                  <option.icon className={`w-5 h-5 ${option.color}`} />
                </div>
                <div>
                  <h3 className="font-semibold">{option.title}</h3>
                  <p className="text-sm text-muted-foreground">{option.responseTime}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{option.description}</p>
              <Button variant="outline" size="sm" className="w-full">
                Get Help
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Help Categories */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Help Categories</h2>
          <Button variant="outline">
            <BookOpen className="w-4 h-4 mr-2" />
            View All Articles
          </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {helpCategories.map((category) => (
            <Card key={category.title} className="border-0 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg ${category.bgColor}`}>
                    <category.icon className={`w-6 h-6 ${category.color}`} />
                  </div>
                  {category.featured && (
                    <Badge variant="secondary" className="text-xs">
                      Featured
                    </Badge>
                  )}
                </div>
                <h3 className="font-semibold mb-2">{category.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{category.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{category.articles} articles</span>
                  <Button variant="ghost" size="sm">
                    Browse
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Popular Articles */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Popular Articles</h2>
        <div className="space-y-4">
          {popularArticles.map((article, index) => (
            <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{article.title}</h3>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>{article.category}</span>
                      <span className="flex items-center">
                        <Eye className="w-4 h-4 mr-1" />
                        {article.views} views
                      </span>
                      <span className="flex items-center">
                        <Star className="w-4 h-4 mr-1 fill-current text-yellow-500" />
                        {article.rating}
                      </span>
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Video className="w-5 h-5 mr-2" />
              Video Tutorials
            </CardTitle>
            <CardDescription>
              Watch step-by-step video guides to master OpusPro
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Play className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">Getting Started Guide</span>
                </div>
                <span className="text-xs text-muted-foreground">5:32</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Play className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">Advanced Video Editing</span>
                </div>
                <span className="text-xs text-muted-foreground">12:45</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Play className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">Analytics Deep Dive</span>
                </div>
                <span className="text-xs text-muted-foreground">8:17</span>
              </div>
            </div>
            <Button className="w-full mt-4">
              View All Tutorials
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="w-5 h-5 mr-2" />
              Documentation
            </CardTitle>
            <CardDescription>
              Comprehensive documentation and API references
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <span className="text-sm">API Reference</span>
                <Download className="w-4 h-4 text-muted-foreground" />
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <span className="text-sm">Developer Guide</span>
                <Download className="w-4 h-4 text-muted-foreground" />
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <span className="text-sm">Integration Examples</span>
                <Download className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>
            <Button className="w-full mt-4">
              Download All
              <Download className="w-4 h-4 ml-2" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Contact Support */}
      <Card className="border-0 shadow-sm bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950">
        <CardContent className="p-8 text-center">
          <HelpCircle className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Still need help?</h3>
          <p className="text-muted-foreground mb-6">
            Our support team is here to help you get the most out of OpusPro.
          </p>
          <div className="flex items-center justify-center space-x-4">
            <Button>
              <MessageCircle className="w-4 h-4 mr-2" />
              Start Live Chat
            </Button>
            <Button variant="outline">
              <Mail className="w-4 h-4 mr-2" />
              Send Email
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
