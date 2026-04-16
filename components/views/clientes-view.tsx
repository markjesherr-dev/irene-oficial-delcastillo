"use client"

import { useState, useEffect } from "react"
import { Search, Loader2, RefreshCw, Phone, Users, Pencil, Trash2, Bot, UserRound } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { getClientes, updateCliente, updateClienteEstadoChat, deleteCliente } from "@/app/actions/clientes"
import { toast } from "sonner"

interface Cliente {
  telefono: string
  nombreCompleto: string
  fechaRegistro: string
  estadoChat: string
}

export function ClientesView() {
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [editingCliente, setEditingCliente] = useState<Cliente | null>(null)
  const [editName, setEditName] = useState("")
  const [isSaving, setIsSaving] = useState(false)
  const [itemToDelete, setItemToDelete] = useState<string | null>(null)

  const loadClientes = async () => {
    setIsLoading(true)
    try {
      const data = await getClientes()
      setClientes(data)
    } catch (error) {
      console.error("Error loading clientes:", error)
      toast.error("Error al cargar los clientes")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadClientes()
  }, [])

  const handleToggleChat = async (telefono: string, currentState: string) => {
    const newState = currentState === "bot" ? "humano" : "bot"
    try {
      await updateClienteEstadoChat(telefono, newState)
      setClientes(clientes.map(c =>
        c.telefono === telefono ? { ...c, estadoChat: newState } : c
      ))
      toast.success(`Chat cambiado a modo ${newState}`)
    } catch (error) {
      toast.error("Error al cambiar el estado del chat")
    }
  }

  const handleEditOpen = (cliente: Cliente) => {
    setEditingCliente(cliente)
    setEditName(cliente.nombreCompleto === "Sin nombre" ? "" : cliente.nombreCompleto)
    setIsEditOpen(true)
  }

  const handleEditSave = async () => {
    if (!editingCliente) return
    setIsSaving(true)
    try {
      await updateCliente(editingCliente.telefono, { nombreCompleto: editName })
      await loadClientes()
      setIsEditOpen(false)
      toast.success("Cliente actualizado")
    } catch (error) {
      toast.error("Error al actualizar el cliente")
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (telefono: string) => {
    try {
      await deleteCliente(telefono)
      await loadClientes()
      toast.success("Cliente eliminado")
    } catch (error) {
      toast.error("Error al eliminar el cliente")
    }
  }

  const filteredClientes = clientes.filter(c =>
    c.nombreCompleto.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.telefono.includes(searchQuery)
  )

  const botCount = clientes.filter(c => c.estadoChat === "bot").length
  const humanoCount = clientes.filter(c => c.estadoChat === "humano").length

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold text-foreground tracking-tight">Clientes</h1>
          <p className="text-muted-foreground">Gestión de clientes registrados vía WhatsApp</p>
        </div>
        <Button variant="outline" size="sm" onClick={loadClientes} disabled={isLoading}>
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
          {/* Stats */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-border/50 shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Clientes</CardTitle>
                <Users className="size-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{clientes.length}</div>
                <p className="text-xs text-muted-foreground mt-1">Registrados en el sistema</p>
              </CardContent>
            </Card>
            <Card className="border-border/50 shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Modo Bot</CardTitle>
                <Bot className="size-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{botCount}</div>
                <p className="text-xs text-muted-foreground mt-1">Atendidos por IA automáticamente</p>
              </CardContent>
            </Card>
            <Card className="border-border/50 shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Modo Humano</CardTitle>
                <UserRound className="size-4 text-amber-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{humanoCount}</div>
                <p className="text-xs text-muted-foreground mt-1">Requieren atención manual</p>
              </CardContent>
            </Card>
          </div>

          {/* Table */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle>Directorio de Clientes</CardTitle>
                  <CardDescription>Contactos registrados por el asistente virtual</CardDescription>
                </div>
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Buscar por nombre o teléfono..."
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
                      <TableHead>Teléfono</TableHead>
                      <TableHead>Nombre</TableHead>
                      <TableHead className="hidden sm:table-cell">Fecha Registro</TableHead>
                      <TableHead>Estado Chat</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredClientes.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                          No se encontraron clientes.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredClientes.map((cliente) => (
                        <TableRow key={cliente.telefono} className="hover:bg-muted/30 transition-colors">
                          <TableCell className="font-mono text-sm">
                            <div className="flex items-center gap-1.5">
                              <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                              {cliente.telefono}
                            </div>
                          </TableCell>
                          <TableCell className="font-medium">{cliente.nombreCompleto}</TableCell>
                          <TableCell className="hidden sm:table-cell text-xs text-muted-foreground">
                            {cliente.fechaRegistro}
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-7 px-2"
                              onClick={() => handleToggleChat(cliente.telefono, cliente.estadoChat)}
                            >
                              {cliente.estadoChat === "bot" ? (
                                <Badge className="bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20 gap-1 cursor-pointer">
                                  <Bot className="h-3 w-3" />
                                  Bot
                                </Badge>
                              ) : (
                                <Badge className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20 gap-1 cursor-pointer">
                                  <UserRound className="h-3 w-3" />
                                  Humano
                                </Badge>
                              )}
                            </Button>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-1">
                              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEditOpen(cliente)}>
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => setItemToDelete(cliente.telefono)}>
                                <Trash2 className="h-4 w-4" />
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

          {/* Edit Dialog */}
          <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
            <DialogContent className="sm:max-w-[400px]">
              <DialogHeader>
                <DialogTitle>Editar Cliente</DialogTitle>
                <DialogDescription>Modifica el nombre del cliente</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label>Teléfono</Label>
                  <Input value={editingCliente?.telefono || ""} disabled />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-nombre">Nombre Completo</Label>
                  <Input
                    id="edit-nombre"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    placeholder="Nombre del cliente"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsEditOpen(false)} disabled={isSaving}>Cancelar</Button>
                <Button onClick={handleEditSave} disabled={isSaving}>
                  {isSaving ? "Guardando..." : "Guardar"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <AlertDialog open={!!itemToDelete} onOpenChange={(open) => !open && setItemToDelete(null)}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>¿Eliminar cliente?</AlertDialogTitle>
                <AlertDialogDescription>
                  Esta acción no se puede deshacer. Se eliminarán también sus citas e interacciones.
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
        </>
      )}
    </div>
  )
}
