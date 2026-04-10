"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import type { Layout, Playlist, ZoneAssignment, LayoutSchedule } from "@/lib/store"

interface LayoutConsoleProps {
  layout: Layout | null
  playlists: Playlist[]
  zoneAssignments: ZoneAssignment[]
  layoutSchedule: LayoutSchedule | null
}

export function LayoutConsole({ layout, playlists, zoneAssignments, layoutSchedule }: LayoutConsoleProps) {
  const getZonePlaylistData = () => {
    if (!layout) return []
    return layout.zones.map((zone) => {
      const assignment = zoneAssignments.find(
        (a) => a.layout_id === layout.layout_id && a.zone_id === zone.id
      )
      const playlist = assignment
        ? playlists.find((p) => p.playlist_id === assignment.playlist_id)
        : null
      return {
        zone_id: zone.id,
        zone_name: zone.name,
        playlist_id: playlist?.playlist_id || null,
        playlist_name: playlist?.name || null,
        items_count: playlist?.items.length || 0,
        total_duration: playlist?.total_duration || 0,
      }
    })
  }

  const layoutTableJson = layout
    ? {
        layout_id: layout.layout_id,
        client_id: layout.client_id,
        name: layout.name,
        resolution: layout.resolution,
        orientation: layout.orientation,
        zones: layout.zones.map((z) => ({
          id: z.id,
          x: z.x,
          y: z.y,
          w: z.width,
          h: z.height,
        })),
        is_active: layout.is_active,
        created_at: "2025-01-15T10:30:00.000Z",
        updated_at: "2025-01-15T10:30:00.000Z",
      }
    : null

  const scheduleJson = layoutSchedule
    ? {
        id: layoutSchedule.id,
        layout_id: layoutSchedule.layout_id,
        time_slots: layoutSchedule.timeSlots,
        created_at: layoutSchedule.created_at,
      }
    : null

  const playlistsJson = playlists.map((p) => ({
    playlist_id: p.playlist_id,
    client_id: p.client_id,
    name: p.name,
    items: p.items.map((item) => ({
      id: item.id,
      content_id: item.content_id,
      content_type: item.content_type,
      name: item.name,
      duration: item.duration,
      display_order: item.display_order,
      schedule_start: item.schedule_start || null,
      schedule_end: item.schedule_end || null,
    })),
    total_duration: p.total_duration,
    is_active: p.is_active,
  }))

  const playerApiJson = layout
    ? {
        layout: {
          id: layout.layout_id,
          name: layout.name,
          resolution: layout.resolution,
          orientation: layout.orientation,
          zones: layout.zones.map((z) => z.id),
        },
        schedule: scheduleJson
          ? {
              time_slots: scheduleJson.time_slots,
            }
          : null,
        zones: Object.fromEntries(
          layout.zones.map((zone) => {
            const assignment = zoneAssignments.find(
              (a) => a.layout_id === layout.layout_id && a.zone_id === zone.id
            )
            const playlist = assignment
              ? playlists.find((p) => p.playlist_id === assignment.playlist_id)
              : null
            return [
              zone.id,
              {
                position: { x: zone.x, y: zone.y, w: zone.width, h: zone.height },
                type: "carousel",
                active_playlist: playlist
                  ? {
                      id: playlist.playlist_id,
                      name: playlist.name,
                      items: playlist.items.map((item) => ({
                        content_id: item.content_id,
                        name: item.name,
                        type: item.content_type,
                        duration: item.duration,
                        schedule: item.schedule_start
                          ? { start: item.schedule_start, end: item.schedule_end }
                          : null,
                      })),
                    }
                  : null,
                default_playlist: null,
              },
            ]
          })
        ),
        global_fallback: {
          type: "image",
          url: "fallback.jpg",
        },
      }
    : null

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">JSON Console</CardTitle>
          <Badge variant="outline">Database Preview</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="layout" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="layout">Layout</TabsTrigger>
            <TabsTrigger value="schedule">Schedule</TabsTrigger>
            <TabsTrigger value="playlists">Playlists</TabsTrigger>
            <TabsTrigger value="player">Player API</TabsTrigger>
          </TabsList>

          <TabsContent value="layout">
            <ScrollArea className="h-80 rounded-md border bg-zinc-950 p-4">
              <pre className="text-xs text-green-400 font-mono">
                {layoutTableJson
                  ? JSON.stringify(layoutTableJson, null, 2)
                  : "// No layout data yet\n// Create or save a layout to see the JSON structure"}
              </pre>
            </ScrollArea>
            <p className="text-xs text-muted-foreground mt-2">
              This is the structure for the <code>layouts</code> table in your database.
            </p>
          </TabsContent>

          <TabsContent value="schedule">
            <ScrollArea className="h-80 rounded-md border bg-zinc-950 p-4">
              <pre className="text-xs text-green-400 font-mono">
                {scheduleJson
                  ? JSON.stringify(scheduleJson, null, 2)
                  : "// No schedule configured\n// Set time slots for the layout to see schedule data"}
              </pre>
            </ScrollArea>
            <p className="text-xs text-muted-foreground mt-2">
              Layout schedule with global time slots. Ad schedules must be within these slots.
            </p>
          </TabsContent>

          <TabsContent value="playlists">
            <ScrollArea className="h-80 rounded-md border bg-zinc-950 p-4">
              <pre className="text-xs text-green-400 font-mono">
                {playlistsJson.length > 0
                  ? JSON.stringify(playlistsJson, null, 2)
                  : "// No playlists created yet\n// Create playlists and assign to zones"}
              </pre>
            </ScrollArea>
            <p className="text-xs text-muted-foreground mt-2">
              Playlists with ads and their individual schedules within the layout time slots.
            </p>
          </TabsContent>

          <TabsContent value="player">
            <ScrollArea className="h-80 rounded-md border bg-zinc-950 p-4">
              <pre className="text-xs text-green-400 font-mono">
                {playerApiJson
                  ? JSON.stringify(playerApiJson, null, 2)
                  : "// Configure layout and assign playlists to see Player API output"}
              </pre>
            </ScrollArea>
            <p className="text-xs text-muted-foreground mt-2">
              This is the API response format for the player application.
            </p>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
