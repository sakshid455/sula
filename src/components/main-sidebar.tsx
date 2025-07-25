
'use client';

import { useContext } from 'react';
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
  Wallet,
  Sparkles,
  Languages,
} from 'lucide-react';
import { ThemeToggle } from './theme-toggle';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LanguageContext, Language } from '@/context/language-context';

export function MainSidebar() {
  const pathname = usePathname();
  const { language, setLanguage } = useContext(LanguageContext);
  
  const menuItems = [
    { href: '/dashboard', label: 'Dashboard', icon: Home },
    { href: '/loans', label: 'Loan Aggregation', icon: HandCoins },
    { href: '/compare-loans', label: 'Compare Loans', icon: GitCompareArrows },
    { href: '/manage-loans', label: 'Manage Loans', icon: Wallet },
    { href: '/schemes', label: 'Government Schemes', icon: Presentation },
    { href: '/credit-score', label: 'Credit Score', icon: LineChart },
    { href: '/learn', label: 'Learn', icon: GraduationCap },
    { href: '/ai-assistant', label: 'AI Assistant', icon: Sparkles },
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
            <div className="w-full flex items-center gap-2 text-sm text-sidebar-foreground p-2 rounded-md hover:bg-sidebar-accent">
                <Languages className="size-4 shrink-0" />
                <Select value={language} onValueChange={(value) => setLanguage(value as Language)}>
                    <SelectTrigger className="w-full border-none bg-transparent focus:ring-0 focus:ring-offset-0 h-auto p-0">
                        <SelectValue placeholder="Language" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="hi">Hindi</SelectItem>
                        <SelectItem value="ta">Tamil</SelectItem>
                        <SelectItem value="mr">Marathi</SelectItem>
                    </SelectContent>
                </Select>
            </div>
          </SidebarMenuItem>
          <SidebarMenuItem>
             <Link href="/settings" className="w-full">
                <SidebarMenuButton 
                  isActive={pathname.startsWith('/settings')}
                  icon={<Settings />}
                  tooltip={{ children: 'Settings' }}
                >
                    Settings
                </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
