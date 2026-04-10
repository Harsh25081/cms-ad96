"use client"

import { useState, useEffect } from "react"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Calendar, Plus, Clock, Layout, Monitor, Smartphone } from "lucide-react"
import Link from "next/link"
import {
  getLayouts,
  getLayoutSchedules,
  getZoneAssignments,
  getPlaylists,
  type Layout as LayoutType,
  type LayoutSchedule,
} from "@/lib/store"

interface ScheduleItem {
  layout: LayoutType
  schedule: LayoutSchedule | null
  zonesWithPlaylists: number
}

export default function SchedulePage() {
  const [scheduleItems, setScheduleItems] = useState<ScheduleItem[]>([])

  useEffect(() => {
    const layouts = getLayouts()
    const schedules = getLayoutSchedules()
    const assignments = getZoneAssignments()

    const items: ScheduleItem[] = layouts.map(layout => {
      const schedule = schedules.find(s => s.layout_id === layout.layout_id) || null
      const zonesWithPlaylists = assignments.filter(a => a.layout_id === layout.layout_id).length
      return { layout, schedule, zonesWithPlaylists }
    })

    setScheduleItems(items)
  }, [])

  const formatTime = (time: string): string => {
    if (!time) return ""
    const [hours, minutes] = time.split(":")
    const hour = parseInt(hours)
    const ampm = hour >= 12 ? "PM" : "AM"
    const displayHour = hour % 12 || 12
    return `${String(displayHour).padStart(2, "0")}:${minutes} ${ampm}`
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 p-6 overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            <h1 className="text-2xl font-semibold">Schedule</h1>
          </div>
          <Button asChild>
            <Link href="/schedule/add">
              <Plus className="w-4 h-4 mr-2" />
              Add Schedule
            </Link>
          </Button>
        </div>

        {scheduleItems.length === 0 ? (
          <Card className="p-8 text-center">
            <Calendar className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No Schedules Yet</h3>
            <p className="text-muted-foreground mb-4">
              Create layouts and configure schedules to see them here.
            </p>
            <Button asChild>
              <Link href="/schedule/add">
                <Plus className="w-4 h-4 mr-2" />
                Create Schedule
              </Link>
            </Button>
          </Card>
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Layout</TableHead>
                  <TableHead>Orientation</TableHead>
                  <TableHead>Zones</TableHead>
                  <TableHead>Time Slots</TableHead>
                  <TableHead>Playlists Assigned</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {scheduleItems.map(({ layout, schedule, zonesWithPlaylists }) => (
                  <TableRow key={layout.layout_id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        {/* Mini preview */}
                        <div
                          className={`relative bg-zinc-900 rounded overflow-hidden ${
                            layout.orientation === "portrait" ? "w-8 h-12" : "w-12 h-8"
                          }`}
                        >
                          {layout.zones.map((zone) => (
                            <div
                              key={zone.id}
                              className="absolute"
                              style={{
                                left: `${zone.x}%`,
                                top: `${zone.y}%`,
                                width: `${zone.width}%`,
                                height: `${zone.height}%`,
                                backgroundColor: zone.color,
                              }}
                            />
                          ))}
                        </div>
                        <span className="font-medium">{layout.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 capitalize">
                        {layout.orientation === "portrait" ? (
                          <Smartphone className="w-4 h-4" />
                        ) : (
                          <Monitor className="w-4 h-4" />
                        )}
                        {layout.orientation}
                      </div>
                    </TableCell>
                    <TableCell>{layout.zones.length} zones</TableCell>
                    <TableCell>
                      {schedule && schedule.timeSlots.length > 0 ? (
                        <div className="space-y-1">
                          {schedule.timeSlots.map((slot, i) => (
                            <Badge key={i} variant="outline" className="mr-1">
                              <Clock className="w-3 h-3 mr-1" />
                              {formatTime(slot.start)} - {formatTime(slot.end)}
                            </Badge>
                          ))}
                        </div>
                      ) : (
                        <span className="text-muted-foreground">Not configured</span>
                      )}
                    </TableCell>
                    <TableCell>
                      {zonesWithPlaylists > 0 ? (
                        <Badge variant="default">
                          {zonesWithPlaylists} / {layout.zones.length}
                        </Badge>
                      ) : (
                        <Badge variant="secondary">None</Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant={schedule ? "default" : "secondary"}>
                        {schedule ? "Scheduled" : "Draft"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </main>
    </div>
  )
}
