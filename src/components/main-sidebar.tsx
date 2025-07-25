
'use client';

import { useContext, memo } from 'react';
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
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LanguageContext, Language } from '@/context/language-context';
import { translations } from '@/lib/translations';

export const MainSidebar = memo(function MainSidebar() {
  const pathname = usePathname();
  const { language, setLanguage } = useContext(LanguageContext);
  const t = translations[language];
  
  const menuItems = [
    { href: '/dashboard', label: t.sidebar_dashboard, icon: Home },
    { href: '/loans', label: t.sidebar_loanAggregation, icon: HandCoins },
    { href: '/compare-loans', label: t.sidebar_compareLoans, icon: GitCompareArrows },
    { href: '/manage-loans', label: t.sidebar_manageLoans, icon: Wallet },
    { href: '/schemes', label: t.sidebar_governmentSchemes, icon: Presentation },
    { href: '/credit-score', label: t.sidebar_creditScore, icon: LineChart },
    { href: '/learn', label: t.sidebar_learn, icon: GraduationCap },
    { href: '/ai-assistant', label: t.sidebar_aiAssistant, icon: Sparkles },
  ];

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary"><path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path></svg>
          <span className="text-lg font-semibold font-headline">{t.appName}</span>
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
                        <SelectValue placeholder={t.sidebar_language} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="en">{t.signup_english}</SelectItem>
                        <SelectItem value="hi">{t.signup_hindi}</SelectItem>
                        <SelectItem value="ta">{t.signup_tamil}</SelectItem>
                        <SelectItem value="mr">{t.signup_marathi}</SelectItem>
                    </SelectContent>
                </Select>
            </div>
          </SidebarMenuItem>
          <SidebarMenuItem>
             <Link href="/settings" className="w-full">
                <SidebarMenuButton 
                  isActive={pathname.startsWith('/settings')}
                  icon={<Settings />}
                  tooltip={{ children: t.settings }}
                >
                    {t.settings}
                </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
});
