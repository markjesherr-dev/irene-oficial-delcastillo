"use client"

import { Calendar, CheckCircle2, ChevronDown, Clock, Database, Footprints, Home, Package, Settings, Users, UserCog, Wand2 } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

type ViewType = "dashboard" | "servicios" | "productos" | "citas" | "citas-confirmadas" | "configuracion" | "podologos" | "horarios" | "clientes"

interface AppSidebarProps {
  currentView: ViewType
  onViewChange: (view: ViewType) => void
}

export function AppSidebar({ currentView, onViewChange }: AppSidebarProps) {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent">
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                <Footprints className="size-4" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-serif font-semibold">Irene</span>
                <span className="truncate text-xs text-sidebar-foreground/70">Podología del Castillo</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navegación</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {/* Dashboard */}
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={currentView === "dashboard"}
                  onClick={() => onViewChange("dashboard")}
                  tooltip="Dashboard"
                >
                  <Home className="size-4" />
                  <span>Dashboard</span>
                </SidebarMenuButton>
              </SidebarMenuItem>

              {/* Catálogo */}
              <Collapsible defaultOpen className="group/collapsible">
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton tooltip="Catálogo">
                      <Database className="size-4" />
                      <span>Catálogo</span>
                      <ChevronDown className="ml-auto size-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton
                          isActive={currentView === "servicios"}
                          onClick={() => onViewChange("servicios")}
                        >
                          <Wand2 className="size-4" />
                          <span>Servicios</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton
                          isActive={currentView === "productos"}
                          onClick={() => onViewChange("productos")}
                        >
                          <Package className="size-4" />
                          <span>Productos</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>

              {/* Equipo */}
              <Collapsible defaultOpen className="group/collapsible">
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton tooltip="Equipo">
                      <UserCog className="size-4" />
                      <span>Equipo</span>
                      <ChevronDown className="ml-auto size-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton
                          isActive={currentView === "podologos"}
                          onClick={() => onViewChange("podologos")}
                        >
                          <Footprints className="size-4" />
                          <span>Podólogos</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton
                          isActive={currentView === "horarios"}
                          onClick={() => onViewChange("horarios")}
                        >
                          <Clock className="size-4" />
                          <span>Horarios</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>

              {/* Clientes */}
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={currentView === "clientes"}
                  onClick={() => onViewChange("clientes")}
                  tooltip="Clientes"
                >
                  <Users className="size-4" />
                  <span>Clientes</span>
                </SidebarMenuButton>
              </SidebarMenuItem>

              {/* Agenda */}
              <Collapsible defaultOpen className="group/collapsible">
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton tooltip="Agenda">
                      <Calendar className="size-4" />
                      <span>Agenda</span>
                      <ChevronDown className="ml-auto size-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton
                          isActive={currentView === "citas"}
                          onClick={() => onViewChange("citas")}
                        >
                          <Calendar className="size-4" />
                          <span>Citas Pendientes</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton
                          isActive={currentView === "citas-confirmadas"}
                          onClick={() => onViewChange("citas-confirmadas")}
                        >
                          <CheckCircle2 className="size-4" />
                          <span>Citas Confirmadas</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>

              {/* Configuración Bot */}
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={currentView === "configuracion"}
                  onClick={() => onViewChange("configuracion")}
                  tooltip="Configuración Bot"
                >
                  <Settings className="size-4" />
                  <span>Configuración Bot</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
