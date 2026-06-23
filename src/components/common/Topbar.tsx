// src/components/common/Topbar.tsx
import { Bell, Search, Settings } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { getInitials } from "@/utils/helpers"

interface TopbarProps {
  title: string
  subtitle?: string
  user?: { name: string; role: string }
  showSearch?: boolean
}

export function Topbar({ title, subtitle, user, showSearch = true }: TopbarProps) {
  return (
    <header className="h-16 border-b bg-white flex items-center justify-between px-6 flex-shrink-0">
      <div>
        <h1 className="text-base font-semibold text-foreground">{title}</h1>
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        {showSearch && (
          <div className="hidden md:flex items-center relative">
            <Search className="absolute left-3 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              className="pl-9 w-56 h-8 text-sm"
            />
          </div>
        )}

        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-blue-600 rounded-full" />
        </Button>

        <Button variant="ghost" size="icon">
          <Settings className="w-4 h-4" />
        </Button>

        {user && (
          <div className="flex items-center gap-2 pl-2 border-l">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="text-xs">{getInitials(user.name)}</AvatarFallback>
            </Avatar>
            <div className="hidden md:block">
              <p className="text-xs font-medium leading-tight">{user.name}</p>
              <p className="text-xs text-muted-foreground leading-tight">{user.role}</p>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
