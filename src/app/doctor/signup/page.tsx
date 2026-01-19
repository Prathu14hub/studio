'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Logo from '@/components/logo';
import { Upload, ArrowLeft } from 'lucide-react';

export default function DoctorSignupPage() {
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
          <CardTitle className="font-headline text-2xl">Doctor Registration</CardTitle>
          <CardDescription className="font-body">Verify your credentials to join our network.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="font-headline">Full Name</Label>
            <Input id="name" type="text" placeholder="Dr. Jane Smith" className="font-body" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="font-headline">Email Address</Label>
            <Input id="email" type="email" placeholder="doctor@hospital.com" className="font-body" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="license" className="font-headline">Doctor License</Label>
            <div className="flex items-center gap-2 rounded-md border border-input p-2">
                <Upload className="h-4 w-4 text-muted-foreground"/>
                <Input id="license" type="file" className="border-0 p-0 h-auto file:font-headline file:text-foreground" />
            </div>
            <p className="text-xs text-muted-foreground font-body">Please upload a valid doctor license for verification.</p>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button className="w-full font-headline" asChild>
            <Link href="/doctor/dashboard">Submit for Verification</Link>
          </Button>
           <p className="text-xs text-muted-foreground text-center font-body">
            Already registered?{' '}
            <Link href="/doctor/login" className="underline hover:text-primary">
              Login
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
