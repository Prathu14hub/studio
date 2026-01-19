'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  HeartPulse,
  LayoutGrid,
  Stethoscope,
  BookUser,
  BotMessageSquare,
  Siren,
  LogOut,
  PanelLeft,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import Logo from '@/components/logo';

const navItems = [
  { href: '/patient/dashboard', icon: LayoutGrid, label: 'Dashboard' },
  { href: '/patient/dashboard/find-doctor', icon: Stethoscope, label: 'Find a Doctor' },
  { href: '/patient/dashboard/medical-history', icon: BookUser, label: 'Medical History' },
  { href: '/patient/dashboard/ai-assistant', icon: BotMessageSquare, label: 'AI Assistant' },
  { href: '/patient/dashboard/emergency', icon: Siren, label: 'Emergency' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navLinks = (isMobile = false) => (
    <nav className={`grid gap-2 text-lg font-medium ${isMobile ? 'p-4' : ''}`}>
      {isMobile && (
         <div className="mb-4">
            <Logo />
         </div>
      )}
      {navItems.map(({ href, icon: Icon, label }) => (
        <Tooltip key={href}>
          <TooltipTrigger asChild>
            <Link
              href={href}
              className={`flex items-center gap-4 rounded-lg px-3 py-2 transition-all hover:text-primary ${
                pathname === href ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'
              } ${isMobile ? 'text-base' : 'justify-center xl:justify-start'}`}
            >
              <Icon className="h-5 w-5" />
              <span className={`${isMobile ? '' : 'hidden xl:inline'}`}>{label}</span>
            </Link>
          </TooltipTrigger>
          {!isMobile && (
            <TooltipContent side="right" className="xl:hidden">
              {label}
            </TooltipContent>
          )}
        </Tooltip>
      ))}
    </nav>
  );

  return (
    <TooltipProvider>
      <div className="grid min-h-screen w-full md:grid-cols-[auto_1fr] lg:grid-cols-[80px_1fr] xl:grid-cols-[240px_1fr]">
        <aside className="hidden border-r bg-card md:block">
          <div className="flex h-full max-h-screen flex-col gap-2">
            <div className="flex h-14 items-center justify-center xl:justify-start border-b px-4 lg:h-[60px] lg:px-6">
              <Logo className="hidden xl:flex" />
               <HeartPulse className="h-6 w-6 text-primary flex xl:hidden"/>
            </div>
            <div className="flex-1 mt-4">{navLinks()}</div>
            <div className="mt-auto p-4">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="w-full flex gap-4 justify-center xl:justify-start" asChild>
                     <Link href="/">
                        <LogOut className="h-5 w-5" />
                        <span className="hidden xl:inline">Logout</span>
                     </Link>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right" className="xl:hidden">Logout</TooltipContent>
              </Tooltip>
            </div>
          </div>
        </aside>
        <div className="flex flex-col">
          <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6 md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="shrink-0 md:hidden">
                  <PanelLeft className="h-5 w-5" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="flex flex-col">
                {navLinks(true)}
              </SheetContent>
            </Sheet>
            <div className="w-full flex-1">
                <Logo />
            </div>
          </header>
          <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </TooltipProvider>
  );
}
