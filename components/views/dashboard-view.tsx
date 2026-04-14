"use client"

import { useEffect, useState } from "react"
import { Calendar, CreditCard, Users, MessageSquare, ClipboardCheck } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { getDashboardStats, getRecentActivity } from "@/app/actions/dashboard"

export function DashboardView() {
  const [stats, setStats] = useState({ totalClientes: 0, citasHoy: 0, pagosPendientes: 0 })
  const [activities, setActivities] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      try {
        const [statsData, activityData] = await Promise.all([
          getDashboardStats(),
          getRecentActivity()
        ])
        setStats(statsData)
        setActivities(activityData)
      } catch (error) {
        console.error("Error loading dashboard data:", error)
      } finally {
        setIsLoading(false)
      }
    }
    loadData()
  }, [])

  if (isLoading) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <p className="text-muted-foreground animate-pulse text-lg">Cargando métricas...</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <h1 className="font-serif text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Resumen general de tu negocio en tiempo real</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Citas Hoy</CardTitle>
            <Calendar className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.citasHoy}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Agendadas para hoy
            </p>
          </CardContent>
        </Card>
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Nuevos Clientes</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.totalClientes}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Total registrados (historico)
            </p>
          </CardContent>
        </Card>
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pagos Pendientes</CardTitle>
            <CreditCard className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.pagosPendientes}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Requieren validación manual
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Activity Table */}
      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle>Actividad Reciente</CardTitle>
          <CardDescription>
            Últimos movimientos detectados en el sistema
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Evento</TableHead>
                <TableHead>Descripción</TableHead>
                <TableHead className="text-right">Fecha / Hora</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activities.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} className="text-center py-6 text-muted-foreground">
                    No se ha detectado actividad reciente.
                  </TableCell>
                </TableRow>
              ) : (
                activities.map((activity) => (
                  <TableRow key={activity.id}>
                    <TableCell>
                      <Badge 
                        variant={
                          activity.tipo === "conversacion" ? "secondary" : 
                          activity.tipo === "cita" ? "default" : "outline"
                        }
                        className="capitalize gap-1 px-2"
                      >
                        {activity.tipo === "conversacion" && <MessageSquare className="h-3 w-3" />}
                        {activity.tipo === "cita" && <ClipboardCheck className="h-3 w-3" />}
                        {activity.tipo === "cliente" && <Users className="h-3 w-3" />}
                        {activity.tipo}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium text-sm">{activity.descripcion}</TableCell>
                    <TableCell className="text-right text-muted-foreground text-xs font-mono">
                      {activity.fecha} {activity.hora}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

