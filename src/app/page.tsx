'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Stethoscope, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Logo from '@/components/logo';

export default function Home() {
  const [showAbout, setShowAbout] = useState(false);
  const aboutSectionRef = useRef<HTMLDivElement>(null);

  const handleAboutClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (!showAbout) {
      setShowAbout(true);
    } else {
      aboutSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (showAbout && aboutSectionRef.current) {
      aboutSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [showAbout]);

  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Logo />
        <nav>
          <a
            href="#about"
            onClick={handleAboutClick}
            className="cursor-pointer text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            About Us
          </a>
        </nav>
      </header>
      <main className="flex-grow">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-br from-background to-secondary/60">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-24">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-4">
                  <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-foreground">
                    Your Health, Simplified.
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl font-body">
                    MediCheck connects you with trusted doctors, helps you manage your medical history, and provides instant health assistance. Never waste a trip to the hospital again.
                  </p>
                   <div className="flex flex-col gap-2 min-[400px]:flex-row">
                        <Button size="lg" className="font-headline" asChild>
                           <Link href="#login">Get Started</Link>
                        </Button>
                    </div>
                </div>
              </div>
              <Image
                alt="Hero image of medical professionals"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full"
                height="450"
                src="https://picsum.photos/seed/med-team/800/450"
                width="800"
                data-ai-hint="medical professional team"
              />
            </div>
          </div>
        </section>

        {showAbout && (
          <section ref={aboutSectionRef} id="about" className="w-full py-12 md:py-24 lg:py-32 bg-background">
            <div className="container px-4 md:px-6">
              <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">About MediCheck</h2>
                  <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
                    MediCheck was founded with a simple mission: to make quality healthcare accessible and convenient for everyone. We believe that managing your health should be straightforward and stress-free. Our platform connects you with a network of trusted doctors, allows you to securely manage your medical history, and provides instant health assistance whenever you need it. We're a team of passionate developers, healthcare professionals, and patient advocates dedicated to simplifying your health journey.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        <section id="login" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Get Started</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
                  Whether you're a patient seeking care or a doctor providing it, we have a dedicated space for you.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-sm items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-2 mt-12">
              <Card className="transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                <CardHeader className="flex flex-col items-center text-center">
                  <div className="p-4 bg-primary/10 rounded-full mb-4">
                    <User className="w-10 h-10 text-primary" />
                  </div>
                  <CardTitle className="font-headline text-2xl">For Patients</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center text-center space-y-4">
                  <p className="text-muted-foreground font-body">
                    Find available doctors, book tokens instantly, and manage your health records with ease.
                  </p>
                  <Button asChild className="w-full md:w-auto font-headline">
                    <Link href="/patient/login">Patient Portal</Link>
                  </Button>
                </CardContent>
              </Card>
              <Card className="transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                <CardHeader className="flex flex-col items-center text-center">
                  <div className="p-4 bg-primary/10 rounded-full mb-4">
                    <Stethoscope className="w-10 h-10 text-primary" />
                  </div>
                  <CardTitle className="font-headline text-2xl">For Doctors</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center text-center space-y-4">
                  <p className="text-muted-foreground font-body">
                    Verify your credentials, manage your schedule and appointments, and connect with your patients.
                  </p>
                  <Button asChild className="w-full md:w-auto font-headline">
                    <Link href="/doctor/login">Doctor Portal</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-muted/50 p-6 md:py-12 w-full">
         <div className="container mx-auto flex justify-center items-center">
            <p className="text-sm text-muted-foreground font-body">&copy; 2024 MediCheck. All rights reserved.</p>
         </div>
      </footer>
    </div>
  );
}
