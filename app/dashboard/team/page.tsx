"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Search, 
  Filter, 
  Plus, 
  MoreHorizontal, 
  Mail, 
  Phone, 
  MapPin,
  Calendar,
  Users,
  UserPlus,
  Shield,
  Crown,
  Star,
  MessageSquare,
  Video,
  FileText
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const teamMembers = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Product Manager",
    email: "sarah.johnson@company.com",
    avatar: "/placeholder.jpg",
    status: "online",
    department: "Product",
    joinDate: "2023-01-15",
    projects: 12,
    performance: "excellent",
    skills: ["Product Strategy", "User Research", "Agile"]
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Senior Developer",
    email: "michael.chen@company.com",
    avatar: "/placeholder.jpg",
    status: "away",
    department: "Engineering",
    joinDate: "2022-08-20",
    projects: 18,
    performance: "excellent",
    skills: ["React", "Node.js", "TypeScript"]
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "UX Designer",
    email: "emily.rodriguez@company.com",
    avatar: "/placeholder.jpg",
    status: "online",
    department: "Design",
    joinDate: "2023-03-10",
    projects: 8,
    performance: "good",
    skills: ["Figma", "User Testing", "Prototyping"]
  },
  {
    id: 4,
    name: "David Kim",
    role: "Marketing Specialist",
    email: "david.kim@company.com",
    avatar: "/placeholder.jpg",
    status: "offline",
    department: "Marketing",
    joinDate: "2022-11-05",
    projects: 15,
    performance: "good",
    skills: ["Digital Marketing", "Content Strategy", "Analytics"]
  },
  {
    id: 5,
    name: "Lisa Thompson",
    role: "Data Analyst",
    email: "lisa.thompson@company.com",
    avatar: "/placeholder.jpg",
    status: "online",
    department: "Analytics",
    joinDate: "2023-02-28",
    projects: 6,
    performance: "excellent",
    skills: ["Python", "SQL", "Data Visualization"]
  },
  {
    id: 6,
    name: "Alex Martinez",
    role: "DevOps Engineer",
    email: "alex.martinez@company.com",
    avatar: "/placeholder.jpg",
    status: "away",
    department: "Engineering",
    joinDate: "2022-12-15",
    projects: 22,
    performance: "excellent",
    skills: ["AWS", "Docker", "Kubernetes"]
  }
]

const teamStats = [
  {
    title: "Total Members",
    value: "24",
    change: "+3",
    changeType: "positive",
    icon: Users,
    color: "text-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-950"
  },
  {
    title: "Active Projects",
    value: "18",
    change: "+2",
    changeType: "positive",
    icon: FileText,
    color: "text-green-600",
    bgColor: "bg-green-50 dark:bg-green-950"
  },
  {
    title: "Avg. Performance",
    value: "4.2/5",
    change: "+0.3",
    changeType: "positive",
    icon: Star,
    color: "text-purple-600",
    bgColor: "bg-purple-50 dark:bg-purple-950"
  },
  {
    title: "Collaboration Score",
    value: "92%",
    change: "+5%",
    changeType: "positive",
    icon: MessageSquare,
    color: "text-orange-600",
    bgColor: "bg-orange-50 dark:bg-orange-950"
  }
]

const departments = ["All", "Engineering", "Design", "Product", "Marketing", "Analytics"]

export default function TeamPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Team</h1>
          <p className="text-muted-foreground">
            Manage your team members and collaboration.
          </p>
        </div>
        <Button>
          <UserPlus className="w-4 h-4 mr-2" />
          Invite Member
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {teamStats.map((stat) => (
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
              placeholder="Search team members..."
              className="pl-9 w-80"
            />
          </div>
          <div className="flex items-center space-x-2">
            {departments.map((dept) => (
              <Button
                key={dept}
                variant={dept === "All" ? "default" : "outline"}
                size="sm"
              >
                {dept}
              </Button>
            ))}
          </div>
        </div>
        <Button variant="outline" size="sm">
          <Filter className="w-4 h-4 mr-2" />
          Filter
        </Button>
      </div>

      {/* Team Members Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {teamMembers.map((member) => (
          <Card key={member.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={member.avatar} alt={member.name} />
                      <AvatarFallback className="bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                      member.status === 'online' ? 'bg-green-500' :
                      member.status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'
                    }`} />
                  </div>
                  <div>
                    <h3 className="font-semibold">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Mail className="w-4 h-4 mr-2" />
                      Send Message
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Video className="w-4 h-4 mr-2" />
                      Start Meeting
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <FileText className="w-4 h-4 mr-2" />
                      View Profile
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Contact Info */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Mail className="w-4 h-4 mr-2" />
                  {member.email}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 mr-2" />
                  {member.department}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center p-3 bg-muted/50 rounded-lg">
                  <div className="text-lg font-semibold">{member.projects}</div>
                  <div className="text-xs text-muted-foreground">Projects</div>
                </div>
                <div className="text-center p-3 bg-muted/50 rounded-lg">
                  <div className="text-lg font-semibold">{member.performance}</div>
                  <div className="text-xs text-muted-foreground">Performance</div>
                </div>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-1 mb-4">
                {member.skills.slice(0, 2).map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
                {member.skills.length > 2 && (
                  <Badge variant="outline" className="text-xs">
                    +{member.skills.length - 2} more
                  </Badge>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Message
                </Button>
                <Button variant="outline" size="sm">
                  <Video className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {teamMembers.length === 0 && (
        <Card className="border-0 shadow-sm">
          <CardContent className="p-12 text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No team members yet</h3>
            <p className="text-muted-foreground mb-4">
              Start building your team by inviting new members.
            </p>
            <Button>
              <UserPlus className="w-4 h-4 mr-2" />
              Invite Member
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
