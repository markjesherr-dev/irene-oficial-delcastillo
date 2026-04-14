"use client"

import { useState, useEffect } from "react"
import { Plus, Pencil, Trash2 } from "lucide-react"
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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import { getServices, createService, updateService, deleteService } from "@/app/actions/services"

export interface Service {
  id: string
  nombre: string
  precioRegular: number
  precioOferta: number | null
  duracion: number
  descripcion: string
}

export function ServicesView() {
  const [services, setServices] = useState<Service[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingService, setEditingService] = useState<Service | null>(null)
  const [formData, setFormData] = useState({
    nombre: "",
    precioRegular: "",
    precioOferta: "",
    duracion: "",
    descripcion: ""
  })

  const loadServices = async () => {
    setIsLoading(true)
    try {
      const data = await getServices()
      setServices(data)
    } catch (error) {
      console.error("Failed to load services:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadServices()
  }, [])

  const handleOpenDialog = (service?: Service) => {
    if (service) {
      setEditingService(service)
      setFormData({
        nombre: service.nombre,
        precioRegular: service.precioRegular.toString(),
        precioOferta: service.precioOferta?.toString() || "",
        duracion: service.duracion.toString(),
        descripcion: service.descripcion
      })
    } else {
      setEditingService(null)
      setFormData({
        nombre: "",
        precioRegular: "",
        precioOferta: "",
        duracion: "",
        descripcion: ""
      })
    }
    setIsDialogOpen(true)
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      const data = {
        nombre: formData.nombre,
        precioRegular: parseFloat(formData.precioRegular),
        precioOferta: formData.precioOferta ? parseFloat(formData.precioOferta) : null,
        duracion: parseInt(formData.duracion),
        descripcion: formData.descripcion
      }

      if (editingService) {
        await updateService(editingService.id, data)
      } else {
        await createService(data)
      }

      await loadServices()
      setIsDialogOpen(false)
    } catch (error) {
      console.error("Failed to save service:", error)
      alert("Error al guardar el servicio")
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm("¿Estás seguro de que quieres eliminar este servicio?")) {
      try {
        await deleteService(id)
        await loadServices()
      } catch (error) {
        console.error("Failed to delete service:", error)
        alert("Error al eliminar el servicio")
      }
    }
  }

  const formatPrice = (price: number) => {
    return `S/ ${price.toFixed(2)}`
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight">Servicios</h1>
          <p className="text-muted-foreground">Gestiona los servicios del spa</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()} className="bg-primary">
              <Plus className="mr-2 h-4 w-4" />
              Añadir Servicio
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>
                {editingService ? "Editar Servicio" : "Nuevo Servicio"}
              </DialogTitle>
              <DialogDescription>
                {editingService 
                  ? "Modifica los datos del servicio" 
                  : "Completa la información del nuevo servicio"}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="nombre">Nombre</Label>
                <Input
                  id="nombre"
                  value={formData.nombre}
                  onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                  placeholder="Nombre del servicio"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="precioRegular">Precio Regular (PEN)</Label>
                  <Input
                    id="precioRegular"
                    type="number"
                    value={formData.precioRegular}
                    onChange={(e) => setFormData({...formData, precioRegular: e.target.value})}
                    placeholder="0.00"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="precioOferta">Precio Oferta (PEN)</Label>
                  <Input
                    id="precioOferta"
                    type="number"
                    value={formData.precioOferta}
                    onChange={(e) => setFormData({...formData, precioOferta: e.target.value})}
                    placeholder="Opcional"
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="duracion">Duración (minutos)</Label>
                <Input
                  id="duracion"
                  type="number"
                  value={formData.duracion}
                  onChange={(e) => setFormData({...formData, duracion: e.target.value})}
                  placeholder="60"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="descripcion">Descripción</Label>
                <Textarea
                  id="descripcion"
                  value={formData.descripcion}
                  onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
                  placeholder="Descripción del servicio"
                  rows={3}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)} disabled={isSaving}>
                Cancelar
              </Button>
              <Button onClick={handleSave} disabled={isSaving}>
                {isSaving ? "Guardando..." : (editingService ? "Guardar Cambios" : "Crear Servicio")}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Servicios</CardTitle>
          <CardDescription>
            {services.length} servicios disponibles
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">ID</TableHead>
                  <TableHead>Nombre</TableHead>
                  <TableHead className="text-right">Precio Regular</TableHead>
                  <TableHead className="text-right">Precio Oferta</TableHead>
                  <TableHead className="text-right">Duración</TableHead>
                  <TableHead className="hidden md:table-cell">Descripción</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-24 text-center">
                      Cargando servicios...
                    </TableCell>
                  </TableRow>
                ) : services.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-24 text-center">
                      No hay servicios registrados.
                    </TableCell>
                  </TableRow>
                ) : (
                  services.map((service) => (
                    <TableRow key={service.id}>
                      <TableCell className="font-mono text-xs text-muted-foreground">
                        {service.id}
                      </TableCell>
                      <TableCell className="font-medium">{service.nombre}</TableCell>
                      <TableCell className="text-right">
                        {formatPrice(service.precioRegular)}
                      </TableCell>
                      <TableCell className="text-right">
                        {service.precioOferta 
                          ? <span className="text-success">{formatPrice(service.precioOferta)}</span>
                          : <span className="text-muted-foreground">-</span>
                        }
                      </TableCell>
                      <TableCell className="text-right">{service.duracion} min</TableCell>
                      <TableCell className="hidden md:table-cell max-w-[200px] truncate text-muted-foreground">
                        {service.descripcion}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8"
                            onClick={() => handleOpenDialog(service)}
                          >
                            <Pencil className="h-4 w-4" />
                            <span className="sr-only">Editar</span>
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={() => handleDelete(service.id)}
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
    </div>
  )
}
