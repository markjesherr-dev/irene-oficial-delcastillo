"use client"

import { useEffect, useState } from "react"
import { Calendar, CheckCircle2, Clock, Footprints, Phone, User, Wand2, Loader2, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getAppointments, updateAppointmentStatus, deleteAppointment } from "@/app/actions/appointments"
import { notificarN8nConfirmacion } from "@/app/actions/citas"
import { toast } from "sonner"

export function AppointmentsView() {
  const [appointments, setAppointments] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const loadAppointments = async () => {
    setIsLoading(true)
    try {
      const data = await getAppointments("ESPERANDO_PAGO")
      setAppointments(data)
    } catch (error) {
      console.error("Error loading appointments:", error)
      toast.error("No se pudieron cargar las citas")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadAppointments()
  }, [])

  const handleConfirmPayment = async (id: string) => {
    try {
      // 1. Actualizar estado en la BD
      await updateAppointmentStatus(id, "CONFIRMADA")
      // 2. Notificar a n8n (fire-and-forget, no bloquea)
      notificarN8nConfirmacion(parseInt(id))
      // 3. Quitar la tarjeta de la vista
      setAppointments(appointments.filter(a => a.id !== id))
      toast.success("Pago confirmado y cita agendada")
    } catch (error) {
      toast.error("Error al confirmar el pago")
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("¿Eliminar esta cita?")) return
    try {
      await deleteAppointment(id)
      setAppointments(appointments.filter(a => a.id !== id))
      toast.success("Cita eliminada")
    } catch (error) {
      toast.error("Error al eliminar")
    }
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('es-PE', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  const formatPrice = (price: number) => {
    return `S/ ${price.toFixed(2)}`
  }

  if (isLoading) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Cargando citas...</span>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight">Citas Pendientes</h1>
          <p className="text-muted-foreground">Valida los pagos de las citas en espera</p>
        </div>
        <Button variant="outline" size="sm" onClick={loadAppointments}>Actualizar</Button>
      </div>

      {appointments.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <CheckCircle2 className="h-12 w-12 text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-medium">No hay citas pendientes</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Todas las citas han sido validadas
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {appointments.map((appointment) => (
            <Card key={appointment.id} className="overflow-hidden border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-3 bg-muted/30">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{appointment.clienteNombre}</CardTitle>
                    <CardDescription className="flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5" />
                      {appointment.clienteTelefono}
                    </CardDescription>
                  </div>
                  <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    Esperando Pago
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm">
                      <Wand2 className="h-4 w-4 text-primary" />
                      <span className="font-semibold">{appointment.servicio}</span>
                    </div>
                    <span className="text-sm font-bold text-primary">{formatPrice(appointment.precio)}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Footprints className="h-4 w-4 text-primary/70" />
                    <span>Podólogo: <span className="font-medium text-foreground">{appointment.podologoNombre}</span></span>
                  </div>
                  
                  <div className="grid gap-2 pt-1">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 p-2 rounded-md">
                      <Calendar className="h-4 w-4 shrink-0" />
                      <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-bold text-muted-foreground/70 leading-none mb-1">Programado (Inicio - Fin)</span>
                        <span className="text-xs">
                          {appointment.fechaInicio} | {appointment.horaInicio} - {appointment.horaFin}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-muted-foreground p-2 border border-border/50 rounded-md">
                      <Clock className="h-4 w-4 shrink-0" />
                      <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-bold text-muted-foreground/70 leading-none mb-1">Registrado el</span>
                        <span className="text-xs">
                          {appointment.fechaRegistro} a las {appointment.horaRegistro}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button 
                    className="flex-1 bg-success text-success-foreground hover:bg-success/90"
                    onClick={() => handleConfirmPayment(appointment.id)}
                  >
                    <CheckCircle2 className="mr-2 h-4 w-4" />
                    Confirmar pago del adelanto
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="text-destructive hover:bg-destructive/10"
                    onClick={() => handleDelete(appointment.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {appointments.length > 0 && (
        <p className="text-sm text-muted-foreground text-center">
          Mostrando {appointments.length} cita{appointments.length !== 1 ? 's' : ''} pendiente{appointments.length !== 1 ? 's' : ''} de pago
        </p>
      )}
    </div>
  )
}

