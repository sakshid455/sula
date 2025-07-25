'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import {
  Landmark,
  LayoutDashboard,
  Wallet,
  Building2,
  LineChart,
  BookOpen,
  Settings,
} from 'lucide-react';
import { ThemeToggle } from './theme-toggle';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function MainSidebar() {
  const pathname = usePathname();
  
  const menuItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/loans', label: 'Loan Aggregation', icon: Wallet },
    { href: '/schemes', label: 'Government Schemes', icon: Building2 },
    { href: '/credit-score', label: 'Credit Score', icon: LineChart },
    { href: '/learn', label: 'Learn', icon: BookOpen },
  ];

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Landmark className="size-6 text-primary" />
          <span className="text-lg font-semibold font-headline">Artha Sahayak</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} className="w-full">
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  icon={<item.icon />}
                  tooltip={{ children: item.label }}
                >
                  {item.label}
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarSeparator />
        <SidebarMenu>
          <SidebarMenuItem>
             <Link href="/settings" className="w-full">
                <SidebarMenuButton 
                  isActive={pathname === '/settings'}
                  icon={<Settings />}
                  tooltip={{ children: 'Settings' }}
                >
                    Settings
                </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="mt-auto flex items-center justify-end">
          <ThemeToggle />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
