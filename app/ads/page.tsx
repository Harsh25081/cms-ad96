"use client"

import { useState } from "react"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Film, Download, Plus, MoreHorizontal, ArrowUpDown } from "lucide-react"
import { sampleAds } from "@/lib/store"

export default function AdsPage() {
  const [nameFilter, setNameFilter] = useState("")
  const [idFilter, setIdFilter] = useState("")

  const filteredAds = sampleAds.filter(ad => {
    const matchesName = ad.name.toLowerCase().includes(nameFilter.toLowerCase())
    const matchesId = ad.ad_id.toLowerCase().includes(idFilter.toLowerCase())
    return matchesName && matchesId
  })

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 p-6 overflow-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <Film className="w-4 h-4" />
          <span>Ads</span>
        </div>

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold">Ads</h1>
            <p className="text-muted-foreground">List of all ads and files</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Proof of Play
            </Button>
            <Button>
              Upload Ad
              <Plus className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-4 mb-4">
          <Input
            placeholder="Filter Ad Name..."
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
            className="max-w-xs"
          />
          <Input
            placeholder="Filter ad_id..."
            value={idFilter}
            onChange={(e) => setIdFilter(e.target.value)}
            className="max-w-xs"
          />
        </div>

        {/* Table */}
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox />
                </TableHead>
                <TableHead>
                  <div className="flex items-center gap-1">
                    Ad Name
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex items-center gap-1">
                    Client Name
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex items-center gap-1">
                    Status
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </TableHead>
                <TableHead>URL</TableHead>
                <TableHead>
                  <div className="flex items-center gap-1">
                    Duration
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex items-center gap-1">
                    Updated At
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </TableHead>
                <TableHead className="w-12">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAds.map((ad) => (
                <TableRow key={ad.ad_id}>
                  <TableCell>
                    <Checkbox />
                  </TableCell>
                  <TableCell className="font-medium">{ad.name}</TableCell>
                  <TableCell>{ad.client_name}</TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className="bg-green-100 text-green-700 border-green-200"
                    >
                      {ad.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-xs">
                    <span className="text-blue-600 truncate block">
                      {ad.url}
                    </span>
                  </TableCell>
                  <TableCell>{ad.duration}</TableCell>
                  <TableCell>{ad.updated_at}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </main>
    </div>
  )
}
