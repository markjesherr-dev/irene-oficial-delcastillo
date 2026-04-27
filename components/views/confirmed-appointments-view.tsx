"use client"

import { useEffect, useState } from "react"
import { CheckCircle2, Clock, Search, Loader2, RefreshCw } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { getAppointments, updateAppointmentStatus } from "@/app/actions/appointments"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

function formatDate(dateStr: string) {
  const date = new Date(dateStr)
  return date.toLocaleDateString('es-PE', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}

function getStatusBadge(estado: string) {
  switch (estado) {
    case "CONFIRMADA":
      return (
        <Badge className="bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20 px-2 py-0.5">
          <Clock className="mr-1 size-3" />
          Confirmada
        </Badge>
      )
    case "COMPLETADA":
      return (
        <Badge className="bg-success/10 text-green-600 dark:text-green-400 border-success/20 px-2 py-0.5">
          <CheckCircle2 className="mr-1 size-3" />
          Completada
        </Badge>
      )
    default:
      return <Badge variant="secondary" className="px-2 py-0.5">{estado}</Badge>
  }
}

export function ConfirmedAppointmentsView() {
  const [appointments, setAppointments] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

  const loadData = async () => {
    setIsLoading(true)
    try {
      const data = await getAppointments()
      // Include CONFIRMADA, COMPLETADA, and REALIZADA
      setAppointments(data.filter(a => ["CONFIRMADA", "COMPLETADA", "REALIZADA"].includes(a.estado)))
    } catch (error) {
      console.error("Error loading confirmed appointments:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleMarkCompleted = async (id: string) => {
    try {
      await updateAppointmentStatus(id, "COMPLETADA")
      setAppointments(appointments.map(a => 
        a.id === id ? { ...a, estado: "COMPLETADA" } : a
      ))
      toast.success("Cita marcada como Completada")
    } catch (error) {
      toast.error("Error al actualizar la cita")
    }
  }

  useEffect(() => {
    loadData()
  }, [])
  
  const filteredAppointments = appointments.filter(appointment =>
    appointment.clienteNombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
    appointment.servicio.toLowerCase().includes(searchQuery.toLowerCase()) ||
    appointment.clienteTelefono.includes(searchQuery)
  )

  const confirmedCount = appointments.filter(a => a.estado === "CONFIRMADA").length
  const completedCount = appointments.filter(a => ["COMPLETADA", "REALIZADA"].includes(a.estado)).length

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold text-foreground tracking-tight">Citas Historial</h1>
          <p className="text-muted-foreground">Control y seguimiento de citas confirmadas</p>
        </div>
        <Button variant="outline" size="sm" onClick={loadData} disabled={isLoading}>
          <RefreshCw className={`mr-2 h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          Actualizar
        </Button>
      </div>

      {isLoading ? (
        <div className="flex h-[300px] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <>
          {/* Stats Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-border/50 shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Por Atender</CardTitle>
                <Clock className="size-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{confirmedCount}</div>
                <p className="text-xs text-muted-foreground mt-1">Citas confirmadas con pago validado</p>
              </CardContent>
            </Card>
            <Card className="border-border/50 shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Completadas</CardTitle>
                <CheckCircle2 className="size-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{completedCount}</div>
                <p className="text-xs text-muted-foreground mt-1">Citas finalizadas exitosamente</p>
              </CardContent>
            </Card>
            <Card className="border-border/50 shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Historial</CardTitle>
                <CheckCircle2 className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{appointments.length}</div>
                <p className="text-xs text-muted-foreground mt-1">Total de citas en el historial</p>
              </CardContent>
            </Card>
          </div>

          {/* Table Card */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle>Historial de Citas</CardTitle>
                  <CardDescription>Registro de citas confirmadas y completadas</CardDescription>
                </div>
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Buscar por cliente, servicio..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 h-9"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border border-border/50">
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow>
                      <TableHead className="w-[80px]">ID</TableHead>
                      <TableHead>Cliente</TableHead>
                      <TableHead className="hidden md:table-cell">Teléfono</TableHead>
                      <TableHead>Servicio</TableHead>
                      <TableHead className="hidden md:table-cell">Podólogo</TableHead>
                      <TableHead className="hidden sm:table-cell">Fecha y hora inicio</TableHead>
                      <TableHead className="hidden sm:table-cell">Fecha y hora fin</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAppointments.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={8} className="h-24 text-center text-muted-foreground">
                          No se encontraron citas confirmadas.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredAppointments.map((appointment) => (
                        <TableRow key={appointment.id} className="hover:bg-muted/30 transition-colors">
                          <TableCell className="font-mono text-xs text-muted-foreground">#{appointment.id}</TableCell>
                          <TableCell className="font-medium">{appointment.clienteNombre}</TableCell>
                          <TableCell className="hidden md:table-cell text-xs text-muted-foreground">
                            {appointment.clienteTelefono}
                          </TableCell>
                          <TableCell className="text-sm font-medium">{appointment.servicio}</TableCell>
                          <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                            {appointment.podologoNombre}
                          </TableCell>
                          <TableCell className="hidden sm:table-cell text-sm italic">
                            {appointment.fechaInicio} {appointment.horaInicio}
                          </TableCell>
                          <TableCell className="hidden sm:table-cell text-sm italic">
                            {appointment.fechaFin} {appointment.horaFin}
                          </TableCell>
                          <TableCell>{getStatusBadge(appointment.estado)}</TableCell>
                          <TableCell className="text-right">
                            {appointment.estado === "CONFIRMADA" && (
                              <Button 
                                size="sm" 
                                variant="outline" 
                                className="bg-success/10 text-success hover:bg-success hover:text-white border-success/30 px-2 h-7"
                                onClick={() => handleMarkCompleted(appointment.id)}
                              >
                                Atención finalizada
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}

