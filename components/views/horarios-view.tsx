"use client"

import { useState, useEffect } from "react"
import { Plus, Pencil, Trash2, Clock, Loader2, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { getHorarios, createHorario, updateHorario, deleteHorario, getPodologosForSelect } from "@/app/actions/horarios"
import { toast } from "sonner"

const DIAS_OPTIONS = [
  { value: "1", label: "Lunes" },
  { value: "2", label: "Martes" },
  { value: "3", label: "Miércoles" },
  { value: "4", label: "Jueves" },
  { value: "5", label: "Viernes" },
  { value: "6", label: "Sábado" },
  { value: "7", label: "Domingo" },
]

interface Horario {
  id: string
  idPodologo: string
  podologoNombre: string
  diaSemana: number
  diaSemanaTexto: string
  horaInicio: string
  horaFin: string
}

interface PodologoOption {
  id: string
  nombre: string
}

export function HorariosView() {
  const [horarios, setHorarios] = useState<Horario[]>([])
  const [podologos, setPodologos] = useState<PodologoOption[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingHorario, setEditingHorario] = useState<Horario | null>(null)
  const [filterPodologo, setFilterPodologo] = useState<string>("all")
  const [formData, setFormData] = useState({
    idPodologo: "",
    diaSemana: "",
    horaInicio: "09:00",
    horaFin: "18:00"
  })
  const [itemToDelete, setItemToDelete] = useState<string | null>(null)

  const loadData = async () => {
    setIsLoading(true)
    try {
      const [horariosData, podologosData] = await Promise.all([
        getHorarios(),
        getPodologosForSelect()
      ])
      setHorarios(horariosData)
      setPodologos(podologosData)
    } catch (error) {
      console.error("Error loading data:", error)
      toast.error("Error al cargar los horarios")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleOpenDialog = (horario?: Horario) => {
    if (horario) {
      setEditingHorario(horario)
      setFormData({
        idPodologo: horario.idPodologo,
        diaSemana: horario.diaSemana.toString(),
        horaInicio: horario.horaInicio,
        horaFin: horario.horaFin
      })
    } else {
      setEditingHorario(null)
      setFormData({ idPodologo: "", diaSemana: "", horaInicio: "09:00", horaFin: "18:00" })
    }
    setIsDialogOpen(true)
  }

  const handleSave = async () => {
    if (!formData.idPodologo || !formData.diaSemana) {
      toast.error("Selecciona podólogo y día")
      return
    }
    setIsSaving(true)
    try {
      const payload = {
        idPodologo: parseInt(formData.idPodologo),
        diaSemana: parseInt(formData.diaSemana),
        horaInicio: formData.horaInicio,
        horaFin: formData.horaFin
      }
      if (editingHorario) {
        await updateHorario(editingHorario.id, payload)
        toast.success("Horario actualizado")
      } else {
        await createHorario(payload)
        toast.success("Horario creado")
      }
      await loadData()
      setIsDialogOpen(false)
    } catch (error) {
      console.error("Error saving horario:", error)
      toast.error("Error al guardar. ¿Ese día ya está asignado?")
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteHorario(id)
      await loadData()
      toast.success("Horario eliminado")
    } catch (error) {
      toast.error("Error al eliminar el horario")
    }
  }

  const filteredHorarios = filterPodologo === "all"
    ? horarios
    : horarios.filter(h => h.idPodologo === filterPodologo)

  // Group by podologo for visual clarity
  const groupedByPodologo = filteredHorarios.reduce((acc, h) => {
    const key = h.podologoNombre
    if (!acc[key]) acc[key] = []
    acc[key].push(h)
    return acc
  }, {} as Record<string, Horario[]>)

  if (isLoading) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Cargando horarios...</span>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight">Horarios</h1>
          <p className="text-muted-foreground">Gestiona los horarios de trabajo de cada podólogo</p>
        </div>
        <div className="flex gap-2">
          <Select value={filterPodologo} onValueChange={setFilterPodologo}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filtrar por podólogo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              {podologos.map(p => (
                <SelectItem key={p.id} value={p.id}>{p.nombre}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => handleOpenDialog()} className="bg-primary">
                <Plus className="mr-2 h-4 w-4" />
                Añadir Horario
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[450px]">
              <DialogHeader>
                <DialogTitle>
                  {editingHorario ? "Editar Horario" : "Nuevo Horario"}
                </DialogTitle>
                <DialogDescription>
                  {editingHorario
                    ? "Modifica el horario de trabajo"
                    : "Asigna un nuevo turno de trabajo"}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label>Podólogo</Label>
                  <Select value={formData.idPodologo} onValueChange={(v) => setFormData({ ...formData, idPodologo: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar podólogo" />
                    </SelectTrigger>
                    <SelectContent>
                      {podologos.map(p => (
                        <SelectItem key={p.id} value={p.id}>{p.nombre}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label>Día de la Semana</Label>
                  <Select value={formData.diaSemana} onValueChange={(v) => setFormData({ ...formData, diaSemana: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar día" />
                    </SelectTrigger>
                    <SelectContent>
                      {DIAS_OPTIONS.map(d => (
                        <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="horario-inicio">Hora Inicio</Label>
                    <Input
                      id="horario-inicio"
                      type="time"
                      value={formData.horaInicio}
                      onChange={(e) => setFormData({ ...formData, horaInicio: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="horario-fin">Hora Fin</Label>
                    <Input
                      id="horario-fin"
                      type="time"
                      value={formData.horaFin}
                      onChange={(e) => setFormData({ ...formData, horaFin: e.target.value })}
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)} disabled={isSaving}>
                  Cancelar
                </Button>
                <Button onClick={handleSave} disabled={isSaving}>
                  {isSaving ? "Guardando..." : (editingHorario ? "Guardar Cambios" : "Crear Horario")}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {Object.entries(groupedByPodologo).map(([nombre, items]) => (
        <Card key={nombre} className="border-border/50 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg">{nombre}</CardTitle>
            </div>
            <CardDescription>{items.length} turno(s) asignado(s)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[80px]">ID</TableHead>
                    <TableHead>Día</TableHead>
                    <TableHead>Hora Inicio</TableHead>
                    <TableHead>Hora Fin</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((horario) => (
                    <TableRow key={horario.id}>
                      <TableCell className="font-mono text-xs text-muted-foreground">{horario.id}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="px-2 py-0.5">
                          {horario.diaSemanaTexto}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-mono">{horario.horaInicio}</TableCell>
                      <TableCell className="font-mono">{horario.horaFin}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleOpenDialog(horario)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => setItemToDelete(horario.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      ))}

      {filteredHorarios.length === 0 && (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Clock className="h-12 w-12 text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-medium">No hay horarios configurados</h3>
            <p className="text-sm text-muted-foreground mt-1">Agrega turnos de trabajo para los podólogos</p>
          </CardContent>
        </Card>
      )}

      <AlertDialog open={!!itemToDelete} onOpenChange={(open) => !open && setItemToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar horario?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. Se eliminará el turno asignado.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction 
              onClick={() => {
                if (itemToDelete) {
                  handleDelete(itemToDelete)
                  setItemToDelete(null)
                }
              }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
