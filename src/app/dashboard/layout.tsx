'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart2, FolderKanban, Home, Plus } from 'lucide-react';
import Logo from '@/components/icons/logo';
import { Button } from '@/components/ui/button';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Header } from '@/components/layout/header';
import { dummyWatchlists } from '@/lib/dummy-data';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <Logo className="h-7 w-7 text-primary" />
            <span className="font-headline text-xl font-bold">
              Tube Insights
            </span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === '/dashboard'}
                tooltip="Dashboard"
              >
                <Link href="/dashboard">
                  <Home />
                  <span>Dashboard</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          <SidebarMenu className="mt-4">
            <div className="mb-1 flex items-center justify-between px-2">
                <span className="text-xs font-semibold text-sidebar-foreground/70">Watchlists</span>
                <Button variant="ghost" size="icon" className="h-6 w-6">
                    <Plus className="h-4 w-4"/>
                </Button>
            </div>
            {dummyWatchlists.map((watchlist) => (
              <SidebarMenuItem key={watchlist.id}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.includes(watchlist.id)}
                  tooltip={watchlist.name}
                >
                  <Link href="#">
                    <FolderKanban />
                    <span>{watchlist.name}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          {/* Footer content if needed */}
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <Header pageTitle="Dashboard" />
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
