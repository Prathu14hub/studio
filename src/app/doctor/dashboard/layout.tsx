'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  CalendarCheck,
  LayoutGrid,
  LogOut,
  PanelLeft,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Logo from '@/components/logo';

const navItems = [
  { href: '/doctor/dashboard', icon: LayoutGrid, label: 'Patient Queue' },
  { href: '#', icon: CalendarCheck, label: 'Availability' },
];

export default function DoctorDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navLinks = (isMobile = false) => (
    <nav className={`grid items-start gap-2 ${isMobile ? 'p-4 font-medium' : 'px-2 text-sm font-medium lg:px-4 mt-4'}`}>
      {isMobile && (
         <div className="mb-4 flex h-14 items-center border-b px-4">
            <Logo />
         </div>
      )}
      {navItems.map(({ href, icon: Icon, label }) => (
        <Link
          key={label}
          href={href}
          className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary ${
            pathname === href ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'
          } ${isMobile ? 'text-base' : ''}`}
        >
          <Icon className={`${isMobile ? 'h-5 w-5' : 'h-4 w-4'}`} />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <aside className="hidden border-r bg-card md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Logo />
          </div>
          <div className="flex-1">{navLinks()}</div>
          <div className="mt-auto p-4">
            <Button variant="ghost" className="w-full justify-start" asChild>
                <Link href="/">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                </Link>
            </Button>
          </div>
        </div>
      </aside>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="shrink-0 md:hidden">
                <PanelLeft className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col p-0">
              {navLinks(true)}
              <div className="mt-auto p-4 border-t">
                  <Button variant="ghost" className="w-full justify-start text-base" asChild>
                      <Link href="/">
                          <LogOut className="mr-2 h-5 w-5" />
                          Logout
                      </Link>
                  </Button>
              </div>
            </SheetContent>
          </Sheet>
          
          <div className="w-full flex-1">
            <h1 className="font-headline text-lg font-semibold">Doctor Dashboard</h1>
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-muted/40">
          {children}
        </main>
      </div>
    </div>
  );
}
