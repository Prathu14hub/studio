import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Logo from '@/components/logo';

export default function DoctorLoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-secondary/50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Logo />
          </div>
          <CardTitle className="font-headline text-2xl">Doctor Login</CardTitle>
          <CardDescription className="font-body">Enter your professional email to receive an OTP.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="font-headline">Email Address</Label>
            <div className="flex gap-2">
              <Input id="email" type="email" placeholder="doctor@hospital.com" className="font-body" />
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
            <Link href="/doctor/dashboard">Login</Link>
          </Button>
          <p className="text-xs text-muted-foreground text-center font-body">
            Need to register?{' '}
            <Link href="/doctor/signup" className="underline hover:text-primary">
              Sign up here
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
