'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Logo from '@/components/logo';
import { Upload, ArrowLeft, Loader2 } from 'lucide-react';
import { useAuth } from '@/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';

export default function DoctorSignupPage() {
  const router = useRouter();
  const auth = useAuth();
  const { toast } = useToast();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [licenseFile, setLicenseFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!auth || !email || !password || !name || !licenseFile) {
      toast({
        variant: 'destructive',
        title: 'Missing Fields',
        description: 'Please fill out all fields and upload your license.',
      });
      return;
    }
    setLoading(true);
    try {
      // In a real app, you would upload the license file to Firebase Storage
      // and then create the user. Here, we'll just simulate the user creation.
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // You would typically store additional doctor info (name, license URL) in Firestore.
      console.log('Doctor created:', userCredential.user);
      
      toast({
        title: 'Registration Submitted',
        description: 'Your registration is submitted for verification. You will be redirected.',
      });
      router.push('/doctor/dashboard');
    } catch (error: any) {
      console.error("Signup error:", error);
      toast({
        variant: 'destructive',
        title: 'Registration Failed',
        description: error.message || 'An error occurred. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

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
            <Input id="name" type="text" placeholder="Dr. Jane Smith" className="font-body" value={name} onChange={(e) => setName(e.target.value)} disabled={loading} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="font-headline">Email Address</Label>
            <Input id="email" type="email" placeholder="doctor@hospital.com" className="font-body" value={email} onChange={(e) => setEmail(e.target.value)} disabled={loading} />
          </div>
           <div className="space-y-2">
            <Label htmlFor="password" className="font-headline">Password</Label>
            <Input id="password" type="password" placeholder="Create a password" className="font-body" value={password} onChange={(e) => setPassword(e.target.value)} disabled={loading} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="license" className="font-headline">Doctor License</Label>
            <div className="flex items-center gap-2 rounded-md border border-input p-2">
                <Upload className="h-4 w-4 text-muted-foreground"/>
                <Input 
                  id="license" 
                  type="file" 
                  className="border-0 p-0 h-auto file:font-headline file:text-foreground"
                  onChange={(e) => setLicenseFile(e.target.files ? e.target.files[0] : null)}
                  disabled={loading}
                />
            </div>
            <p className="text-xs text-muted-foreground font-body">Please upload a valid doctor license for verification.</p>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button className="w-full font-headline" onClick={handleSignup} disabled={loading}>
            {loading ? <Loader2 className="animate-spin" /> : 'Submit for Verification'}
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
