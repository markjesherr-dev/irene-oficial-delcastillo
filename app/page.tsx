"use client"

import { useState } from "react"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { LoginForm } from "@/components/login-form"
import { DashboardView } from "@/components/views/dashboard-view"
import { ServicesView } from "@/components/views/services-view"
import { ProductsView } from "@/components/views/products-view"
import { AppointmentsView } from "@/components/views/appointments-view"
import { ConfirmedAppointmentsView } from "@/components/views/confirmed-appointments-view"
import { BotConfigView } from "@/components/views/bot-config-view"

type ViewType = "dashboard" | "servicios" | "productos" | "citas" | "citas-confirmadas" | "configuracion"

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentView, setCurrentView] = useState<ViewType>("dashboard")

  if (!isLoggedIn) {
    return <LoginForm onLogin={() => setIsLoggedIn(true)} />
  }

  return (
    <SidebarProvider>
      <AppSidebar currentView={currentView} onViewChange={setCurrentView} />
      <SidebarInset>
        <DashboardHeader onLogout={() => setIsLoggedIn(false)} />
        <main className="flex-1 overflow-auto">
          {currentView === "dashboard" && <DashboardView />}
          {currentView === "servicios" && <ServicesView />}
          {currentView === "productos" && <ProductsView />}
          {currentView === "citas" && <AppointmentsView />}
          {currentView === "citas-confirmadas" && <ConfirmedAppointmentsView />}
          {currentView === "configuracion" && <BotConfigView />}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
