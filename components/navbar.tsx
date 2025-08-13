"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Video, User, Settings, ChevronDown } from "lucide-react"

export function Navbar() {
  return (
    <nav className="bg-[#0a0a0a] border-b border-gray-800 sticky top-0 z-50">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Video className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">OpusClip</span>
          </Link>

          <div className="flex items-center space-x-8">
            <Link href="/dashboard" className="text-gray-300 hover:text-white font-medium transition-colors">
              Dashboard
            </Link>
            <Link href="/pricing" className="text-gray-300 hover:text-white font-medium transition-colors">
              Pricing
            </Link>

            <div className="flex items-center space-x-3">
              {/* User Menu */}
              <div className="flex items-center space-x-2 bg-gray-800/50 rounded-lg px-3 py-2 hover:bg-gray-800 transition-colors cursor-pointer">
                <div className="w-7 h-7 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm text-gray-300">John Doe</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>

              <Link href="/account">
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white hover:bg-gray-800">
                  <Settings className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
