"use client"

import { useEffect, useState } from "react"
import { Building2, FileText, MessageSquare, Save, Loader2, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { getBotConfig, updateBotConfig, type BotConfig } from "@/app/actions/bot-config"
import { toast } from "sonner"

export function BotConfigView() {
  const [config, setConfig] = useState<BotConfig>({
    welcome_prompt: "",
    business_info: "",
    reservation_policy: ""
  })
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    async function loadConfig() {
      try {
        const data = await getBotConfig()
        setConfig(data)
      } catch (error) {
        console.error("Error loading bot config:", error)
        toast.error("Error al cargar la configuración")
      } finally {
        setIsLoading(false)
      }
    }
    loadConfig()
  }, [])

  const handleSave = async () => {
    setIsSaving(true)
    setSaved(false)
    try {
      await updateBotConfig(config)
      setSaved(true)
      toast.success("Configuración guardada correctamente")
      setTimeout(() => setSaved(false), 3000)
    } catch (error) {
      console.error("Error saving bot config:", error)
      toast.error("Error al guardar los cambios")
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Cargando configuración...</span>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight">Configuración del Bot</h1>
          <p className="text-muted-foreground">Personaliza los mensajes y reglas de Valeria</p>
        </div>
        <Button onClick={handleSave} disabled={isSaving} className="min-w-[140px]">
          {isSaving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Guardando
            </>
          ) : saved ? (
            <>
              <CheckCircle2 className="mr-2 h-4 w-4" />
              ¡Guardado!
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Guardar Cambios
            </>
          )}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6 lg:col-span-2">
          {/* Welcome Prompt */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Mensaje de Bienvenida</CardTitle>
              </div>
              <CardDescription>
                El mensaje inicial que Valeria envía a los usuarios cuando inician una conversación
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2">
                <Label htmlFor="welcome_prompt" className="sr-only">
                  Prompt de Bienvenida
                </Label>
                <Textarea
                  id="welcome_prompt"
                  value={config.welcome_prompt}
                  onChange={(e) => setConfig({...config, welcome_prompt: e.target.value})}
                  rows={6}
                  className="resize-none focus-visible:ring-primary"
                  placeholder="Escribe el mensaje de bienvenida..."
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Business Info */}
        <Card className="border-border/50 shadow-sm flex flex-col">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg">Datos del Negocio</CardTitle>
            </div>
            <CardDescription>
              Información general que Valeria utilizará para responder consultas
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            <div className="grid gap-2 h-full">
              <Label htmlFor="business_info" className="sr-only">
                Datos del Negocio
              </Label>
              <Textarea
                id="business_info"
                value={config.business_info}
                onChange={(e) => setConfig({...config, business_info: e.target.value})}
                rows={12}
                className="resize-none font-sans text-sm h-full min-h-[250px]"
                placeholder="Dirección, teléfono, horarios, servicios detallados..."
              />
            </div>
          </CardContent>
        </Card>

        {/* Reservation Policy */}
        <Card className="border-border/50 shadow-sm flex flex-col">
          <CardHeader>
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg">Política de Reserva</CardTitle>
            </div>
            <CardDescription>
              Reglas y condiciones para agendar citas (anticipos, cancelaciones)
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            <div className="grid gap-2 h-full">
              <Label htmlFor="reservation_policy" className="sr-only">
                Política de Reserva
              </Label>
              <Textarea
                id="reservation_policy"
                value={config.reservation_policy}
                onChange={(e) => setConfig({...config, reservation_policy: e.target.value})}
                rows={12}
                className="resize-none h-full min-h-[250px]"
                placeholder="Anticipo requerido, reglas de cancelación, tiempo de espera..."
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

