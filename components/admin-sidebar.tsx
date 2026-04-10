"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  Users,
  Monitor,
  Film,
  LayoutGrid,
  Calendar,
  GitBranch,
  QrCode,
  CreditCard,
  FileText,
  ChevronDown,
  ChevronUp,
  Layout,
} from "lucide-react"

interface MenuItem {
  label: string
  icon: React.ReactNode
  href?: string
  subItems?: { label: string; href: string }[]
}

const menuItems: MenuItem[] = [
  { label: "Users", icon: <Users size={18} />, href: "/users" },
  { label: "Devices", icon: <Monitor size={18} />, href: "/devices" },
  {
    label: "Ads",
    icon: <Film size={18} />,
    subItems: [
      { label: "All", href: "/ads" },
      { label: "Clients", href: "/ads/clients" },
    ],
  },
  { label: "Screen Layout", icon: <Layout size={18} />, href: "/screen-layout" },
  { label: "Carousels", icon: <LayoutGrid size={18} />, href: "/carousels" },
  {
    label: "Schedule",
    icon: <Calendar size={18} />,
    subItems: [
      { label: "All", href: "/schedule" },
      { label: "Add", href: "/schedule/add" },
      { label: "Calendar", href: "/schedule/calendar" },
      { label: "Placeholder", href: "/schedule/placeholder" },
    ],
  },
  { label: "Version Control", icon: <GitBranch size={18} />, href: "/version-control" },
  { label: "QR Campaign", icon: <QrCode size={18} />, href: "/qr-campaign" },
  { label: "Plans", icon: <CreditCard size={18} />, href: "/plans" },
  { label: "Export Details", icon: <FileText size={18} />, href: "/export" },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const [expanded, setExpanded] = useState<string[]>(["Ads", "Schedule"])

  const toggleExpand = (label: string) => {
    setExpanded((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]
    )
  }

  const isActive = (href: string) => pathname === href
  const isParentActive = (item: MenuItem) => {
    if (item.href) return pathname === item.href
    return item.subItems?.some((sub) => pathname === sub.href)
  }

  return (
    <aside className="w-64 min-h-screen bg-gray-50 text-gray-900 flex flex-col border-r border-gray-200">
      {/* Logo */}
      <div className="p-4 border-b border-gray-200 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 via-green-400 to-blue-500 flex items-center justify-center">
          <span className="text-black font-bold text-lg">D</span>
        </div>
        <div>
          <h1 className="font-semibold text-gray-900">Ad96 Console</h1>
          <p className="text-xs text-gray-500">Enterprise</p>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 py-4">
        <p className="px-4 text-xs text-gray-500 uppercase tracking-wider mb-2">Signage</p>
        {menuItems.map((item) => (
          <div key={item.label}>
            {item.subItems ? (
              <>
                <button
                  onClick={() => toggleExpand(item.label)}
                  className={cn(
                    "w-full flex items-center justify-between px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-100 transition-colors",
                    isParentActive(item) && "bg-gray-100 text-blue-600"
                  )}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {expanded.includes(item.label) ? (
                    <ChevronUp size={16} />
                  ) : (
                    <ChevronDown size={16} />
                  )}
                </button>
                {expanded.includes(item.label) && (
                  <div className="ml-4 border-l border-gray-200">
                    {item.subItems.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className={cn(
                          "block px-6 py-2 text-sm text-gray-600 hover:bg-gray-100 transition-colors",
                          isActive(sub.href) && "bg-blue-50 text-blue-600 border-l-2 border-blue-600 -ml-[1px]"
                        )}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <Link
                href={item.href!}
                className={cn(
                  "flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-100 transition-colors",
                  isActive(item.href!) && "bg-blue-50 text-blue-600 border-l-2 border-blue-600"
                )}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            )}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 flex items-center gap-3">
        <div className="w-8 h-8 rounded bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-700">
          AD
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900 truncate">Admin</p>
          <p className="text-xs text-gray-500 truncate">admin@ad96.in</p>
        </div>
      </div>
    </aside>
  )
}
