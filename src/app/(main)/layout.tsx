"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Users,
  User,
  Shield,
  Ticket,
  FileText,
  LineChart,
  BrainCircuit,
  PanelLeft,
} from "lucide-react";

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarInset,
  useSidebar
} from "@/components/ui/sidebar";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/dashboard", icon: Home, label: "Dashboard" },
  { href: "/organizations", icon: Users, label: "Organizations" },
  { href: "/tour-guides", icon: User, label: "Tour Guides" },
  { href: "/rangers", icon: Shield, label: "Rangers" },
  { href: "/token-purchases", icon: Ticket, label: "Token Purchases" },
  { href: "/daily-reports", icon: FileText, label: "Daily Reports" },
  { href: "/reports", icon: LineChart, label: "Advanced Reports" },
  { href: "/difficulties-summary", icon: BrainCircuit, label: "Difficulties Summary" },
];

function Header() {
  const { isMobile } = useSidebar()
  return (
    <header className="flex h-14 items-center gap-4 border-b bg-background/95 backdrop-blur-sm px-4 lg:h-[60px] lg:px-6 sticky top-0 z-30">
      <SidebarTrigger asChild={isMobile}>
        <Button variant="outline" size="icon" className="shrink-0 md:hidden">
          <PanelLeft className="h-5 w-5" />
          <span className="sr-only">Toggle navigation menu</span>
        </Button>
      </SidebarTrigger>
      <div className="w-full flex-1">
        {/* Placeholder for header search or actions */}
      </div>
    </header>
  )
}

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} legacyBehavior passHref>
                  <SidebarMenuButton
                    isActive={pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href))}
                    tooltip={{ children: item.label, side: "right" }}
                  >
                    <item.icon className="h-5 w-5" />
                    <span className="font-body text-base">{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="flex flex-col h-full">
          <Header />
          <main className="flex-1 p-4 md:p-6 lg:p-8 bg-background">
            {children}
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
