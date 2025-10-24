import Link from "next/link";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarTrigger
} from "@/components/ui/sidebar";
import { FacialTimeKeeperLogo } from "@/components/facial-timekeeper-logo";
import { HardHat, LayoutDashboard, Users, UserSquare, BarChart, Settings, CalendarClock, Tv, UserPlus, ShieldCheck, Siren } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <FacialTimeKeeperLogo className="h-8 w-8 text-primary" />
            <span className="text-lg font-semibold">Facial TimeKeeper</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Dashboard">
                <Link href="/dashboard">
                  <LayoutDashboard />
                  <span>Dashboard</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarGroup>
              <SidebarGroupLabel>Management</SidebarGroupLabel>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Employees">
                  <Link href="/dashboard/employees">
                    <Users />
                    <span>Employees</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Visitors">
                  <Link href="/dashboard/visitors">
                    <UserSquare />
                    <span>Visitors</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Contractors">
                  <Link href="/dashboard/contractors">
                    <HardHat />
                    <span>Contractors</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Reports">
                  <Link href="/dashboard/reports">
                    <BarChart />
                    <span>Reports</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarGroup>

            <SidebarGroup>
                <SidebarGroupLabel>Actions</SidebarGroupLabel>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Add Employee">
                    <Link href="/dashboard/add-employee">
                      <UserPlus />
                      <span>Add Employee</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Add Visitor">
                    <Link href="/dashboard/add-visitor">
                      <UserPlus />
                      <span>Add Visitor</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Add Contractor">
                    <Link href="/dashboard/add-contractor">
                      <UserPlus />
                      <span>Add Contractor</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>Configuration</SidebarGroupLabel>
               <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Anomaly Detection">
                  <Link href="/dashboard/reports/anomaly-detection">
                    <Siren />
                    <span>Anomaly Detection</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Shifts">
                  <Link href="/dashboard/shifts">
                    <CalendarClock />
                    <span>Shifts</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
               <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Access Control">
                  <Link href="/dashboard/settings/access-control">
                    <ShieldCheck />
                    <span>Access Control</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Settings">
                  <Link href="/dashboard/settings">
                    <Settings />
                    <span>Settings</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarGroup>

            <SidebarGroup>
                <SidebarGroupLabel>Kiosk</SidebarGroupLabel>
                <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Go to Kiosk">
                    <Link href="/kiosk">
                    <Tv />
                    <span>Kiosk View</span>
                    </Link>
                </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarGroup>

          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
            <SidebarTrigger className="md:hidden"/>
            <div className="w-full flex-1">
                {/* Can add search bar here */}
            </div>
            {/* Can add user profile button here */}
        </header>
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
