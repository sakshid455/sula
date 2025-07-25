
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
  Home,
  HandCoins,
  Presentation,
  GraduationCap,
  Settings,
  LineChart,
  GitCompareArrows,
  Wallet
} from 'lucide-react';
import { ThemeToggle } from './theme-toggle';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function MainSidebar() {
  const pathname = usePathname();
  
  const menuItems = [
    { href: '/dashboard', label: 'Dashboard', icon: Home },
    { href: '/loans', label: 'Loan Aggregation', icon: HandCoins },
    { href: '/compare-loans', label: 'Compare Loans', icon: GitCompareArrows },
    { href: '/manage-loans', label: 'Manage Loans', icon: Wallet },
    { href: '/schemes', label: 'Government Schemes', icon: Presentation },
    { href: '/credit-score', label: 'Credit Score', icon: LineChart },
    { href: '/learn', label: 'Learn', icon: GraduationCap },
  ];

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary"><path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path></svg>
          <span className="text-lg font-semibold font-headline">FinApp</span>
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
