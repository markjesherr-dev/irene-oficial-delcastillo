"use client"

import { useState, useEffect } from "react"
import { Plus, Pencil, Trash2, UserCheck, UserX, Loader2 } from "lucide-react"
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
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { getPodologos, createPodologo, updatePodologo, deletePodologo } from "@/app/actions/podologos"
import { toast } from "sonner"

interface Podologo {
  id: string
  nombre: string
  emailCalendar: string
  activo: boolean
}

export function PodologosView() {
  const [podologos, setPodologos] = useState<Podologo[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingPodologo, setEditingPodologo] = useState<Podologo | null>(null)
  const [formData, setFormData] = useState({
    nombre: "",
    emailCalendar: "",
    activo: true
  })
  const [itemToDelete, setItemToDelete] = useState<string | null>(null)

  const loadPodologos = async () => {
    setIsLoading(true)
    try {
      const data = await getPodologos()
      setPodologos(data)
    } catch (error) {
      console.error("Error loading podologos:", error)
      toast.error("Error al cargar los podólogos")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadPodologos()
  }, [])

  const handleOpenDialog = (podologo?: Podologo) => {
    if (podologo) {
      setEditingPodologo(podologo)
      setFormData({
        nombre: podologo.nombre,
        emailCalendar: podologo.emailCalendar,
        activo: podologo.activo
      })
    } else {
      setEditingPodologo(null)
      setFormData({ nombre: "", emailCalendar: "", activo: true })
    }
    setIsDialogOpen(true)
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      if (editingPodologo) {
        await updatePodologo(editingPodologo.id, formData)
        toast.success("Podólogo actualizado")
      } else {
        await createPodologo(formData)
        toast.success("Podólogo creado")
      }
      await loadPodologos()
      setIsDialogOpen(false)
    } catch (error) {
      console.error("Error saving podologo:", error)
      toast.error("Error al guardar el podólogo")
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await deletePodologo(id)
      await loadPodologos()
      toast.success("Podólogo eliminado")
    } catch (error) {
      console.error("Error deleting podologo:", error)
      toast.error("No se pudo eliminar. Puede tener citas asociadas.")
    }
  }

  if (isLoading) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Cargando podólogos...</span>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight">Podólogos</h1>
          <p className="text-muted-foreground">Gestiona el equipo de podólogos del consultorio</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()} className="bg-primary">
              <Plus className="mr-2 h-4 w-4" />
              Añadir Podólogo
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>
                {editingPodologo ? "Editar Podólogo" : "Nuevo Podólogo"}
              </DialogTitle>
              <DialogDescription>
                {editingPodologo
                  ? "Modifica los datos del podólogo"
                  : "Completa la información del nuevo podólogo"}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="podo-nombre">Nombre</Label>
                <Input
                  id="podo-nombre"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  placeholder="Nombre del podólogo"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="podo-email">Email Google Calendar</Label>
                <Input
                  id="podo-email"
                  value={formData.emailCalendar}
                  onChange={(e) => setFormData({ ...formData, emailCalendar: e.target.value })}
                  placeholder="ID del calendario de Google"
                />
              </div>
              <div className="flex items-center gap-3">
                <Switch
                  id="podo-activo"
                  checked={formData.activo}
                  onCheckedChange={(checked) => setFormData({ ...formData, activo: checked })}
                />
                <Label htmlFor="podo-activo">Activo</Label>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)} disabled={isSaving}>
                Cancelar
              </Button>
              <Button onClick={handleSave} disabled={isSaving}>
                {isSaving ? "Guardando..." : (editingPodologo ? "Guardar Cambios" : "Crear Podólogo")}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Equipo de Podólogos</CardTitle>
          <CardDescription>{podologos.length} podólogos registrados</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">ID</TableHead>
                  <TableHead>Nombre</TableHead>
                  <TableHead className="hidden md:table-cell">Email Calendar</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {podologos.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                      No hay podólogos registrados.
                    </TableCell>
                  </TableRow>
                ) : (
                  podologos.map((podologo) => (
                    <TableRow key={podologo.id}>
                      <TableCell className="font-mono text-xs text-muted-foreground">
                        {podologo.id}
                      </TableCell>
                      <TableCell className="font-medium">{podologo.nombre}</TableCell>
                      <TableCell className="hidden md:table-cell text-xs text-muted-foreground max-w-[250px] truncate">
                        {podologo.emailCalendar}
                      </TableCell>
                      <TableCell>
                        {podologo.activo ? (
                          <Badge className="bg-success/10 text-green-600 dark:text-green-400 border-success/20 gap-1">
                            <UserCheck className="h-3 w-3" />
                            Activo
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="gap-1">
                            <UserX className="h-3 w-3" />
                            Inactivo
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleOpenDialog(podologo)}
                          >
                            <Pencil className="h-4 w-4" />
                            <span className="sr-only">Editar</span>
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={() => setItemToDelete(podologo.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Eliminar</span>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <AlertDialog open={!!itemToDelete} onOpenChange={(open) => !open && setItemToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar podólogo?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. Se eliminará este podólogo de la base de datos.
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
