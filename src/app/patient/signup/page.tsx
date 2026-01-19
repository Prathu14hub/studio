import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Logo from '@/components/logo';

export default function PatientSignupPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-secondary/50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Logo />
          </div>
          <CardTitle className="font-headline text-2xl">Create Patient Account</CardTitle>
          <CardDescription className="font-body">Register to start managing your health.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="font-headline">Full Name</Label>
            <Input id="name" type="text" placeholder="John Doe" className="font-body" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone" className="font-headline">Phone Number</Label>
            <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" className="font-body" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="otp" className="font-headline">OTP</Label>
            <Input id="otp" type="text" placeholder="Enter OTP sent to your phone" className="font-body" />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button className="w-full font-headline" asChild>
            <Link href="/patient/dashboard">Register</Link>
          </Button>
          <p className="text-xs text-muted-foreground text-center font-body">
            Already have an account?{' '}
            <Link href="/patient/login" className="underline hover:text-primary">
              Login
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
