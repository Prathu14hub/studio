'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Logo from '@/components/logo';
import { ArrowLeft } from 'lucide-react';

export default function PatientLoginPage() {
  const router = useRouter();

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-secondary/50 p-4">
      <Button variant="ghost" className="absolute top-6 left-6" onClick={() => router.back()}>
        <ArrowLeft className="h-5 w-5 mr-2" />
        Back
      </Button>
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Logo />
          </div>
          <CardTitle className="font-headline text-2xl">Patient Login</CardTitle>
          <CardDescription className="font-body">Enter your phone number to receive an OTP.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="phone" className="font-headline">Phone Number</Label>
            <div className="flex gap-2">
              <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" className="font-body" />
              <Button variant="outline" className="font-headline">Send OTP</Button>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="otp" className="font-headline">OTP</Label>
            <Input id="otp" type="text" placeholder="Enter your 6-digit OTP" className="font-body" />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button className="w-full font-headline" asChild>
            <Link href="/patient/dashboard">Login</Link>
          </Button>
          <p className="text-xs text-muted-foreground text-center font-body">
            Don't have an account?{' '}
            <Link href="/patient/signup" className="underline hover:text-primary">
              Sign up
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
