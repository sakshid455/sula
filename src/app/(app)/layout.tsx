
import type { PropsWithChildren } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { MainSidebar } from '@/components/main-sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { LanguageProvider } from '@/context/language-context';



export default function AppLayout({ children }: PropsWithChildren) {
  return (
    <LanguageProvider>
      <SidebarProvider>
          <MainSidebar />
          <div className="flex flex-1 flex-col">
              <header className="flex h-14 items-center gap-4 border-b bg-background px-4 lg:h-[60px] lg:px-6">
                  <div className="md:hidden">
                      <SidebarTrigger />
                  </div>
                  <div className="w-full flex-1">
                      {/* Can be used for a global search bar in the future */}
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="secondary" size="icon" className="rounded-full">
                        <Avatar>
                          <AvatarImage src="https://placehold.co/40x40" alt="User Avatar" />
                          <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                        <span className="sr-only">Toggle user menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>My Account</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <Link href="/settings">
                        <DropdownMenuItem>Settings</DropdownMenuItem>
                      </Link>
                      <DropdownMenuItem>Support</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <Link href="/login">
                        <DropdownMenuItem>Logout</DropdownMenuItem>
                      </Link>
                    </DropdownMenuContent>
                  </DropdownMenu>
              </header>
              <main className="flex-1 overflow-auto p-4 sm:p-6">{children}</main>
          </div>
          
      </SidebarProvider>
    </LanguageProvider>
  );
}
