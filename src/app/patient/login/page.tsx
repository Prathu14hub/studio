'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Logo from '@/components/logo';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { useAuth } from '@/firebase';
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';

// To make RecaptchaVerifier work, we need to extend the window interface
declare global {
  interface Window {
    recaptchaVerifier?: RecaptchaVerifier;
    confirmationResult?: ConfirmationResult;
    grecaptcha?: any;
  }
}

export default function PatientLoginPage() {
  const router = useRouter();
  const auth = useAuth();
  const { toast } = useToast();

  const [phone, setPhone] = useState('+91');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const recaptchaContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Wait for auth to be available
    if (!auth) return;

    // The reCAPTCHA verifier needs a container element.
    // This guard ensures we don't proceed until the ref is attached.
    if (!recaptchaContainerRef.current) return;

    // This cleanup function is critical.
    // It runs when the component unmounts or when `auth` changes.
    // It clears the reCAPTCHA widget to prevent memory leaks and errors
    // on subsequent page loads.
    const cleanup = () => {
        if (window.recaptchaVerifier) {
            window.recaptchaVerifier.clear();
            window.recaptchaVerifier = undefined;
        }
        if(window.grecaptcha && recaptchaContainerRef.current) {
            // This is a bit of a hack, but it's the most reliable way to
            // ensure the reCAPTCHA badge is removed from the DOM.
            recaptchaContainerRef.current.innerHTML = '';
        }
    }
    
    // Create a new verifier instance and attach it to the window.
    // This will be used to verify the user's request.
    const verifier = new RecaptchaVerifier(auth, recaptchaContainerRef.current, {
      'size': 'invisible',
      'callback': () => {
        // This callback is for when the reCAPTCHA is solved.
        // It's mostly for visible reCAPTCHA; with invisible, the
        // `signInWithPhoneNumber` call triggers the challenge.
      },
    });
    window.recaptchaVerifier = verifier;

    return cleanup;
  }, [auth]); // Rerun the effect if the auth instance changes.

  const handleSendOtp = async () => {
    setPhoneError('');
    if (!auth || !window.recaptchaVerifier || !phone.trim()) {
       setPhoneError('Please enter a phone number.');
      return;
    }
    setLoading(true);
    try {
      const confirmationResult = await signInWithPhoneNumber(auth, phone, window.recaptchaVerifier);
      window.confirmationResult = confirmationResult;
      setOtpSent(true);
      toast({
        title: 'OTP Sent',
        description: 'An OTP has been sent to your phone number.',
      });
    } catch (error: any) {
      // The console.error was likely triggering the Next.js error overlay.
      // The error is handled, so we rely on UI feedback instead.
      // The invisible reCAPTCHA should reset automatically on most client-side errors.

      if (error.code === 'auth/invalid-phone-number') {
        setPhoneError("Invalid format. Please include the country code (e.g., +919876543210).");
      } else if (error.code === 'auth/billing-not-enabled') {
        toast({
          variant: 'destructive',
          title: 'Service Unavailable',
          description: "Phone number sign-in is a premium feature. To use it, please enable billing on your Firebase project in the Firebase console.",
        });
      }
       else {
        toast({
          variant: 'destructive',
          title: 'Error Sending OTP',
          description: 'Could not send OTP. Please check the number or try again later.',
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!window.confirmationResult || !otp.trim()) {
       toast({
        variant: 'destructive',
        title: 'Invalid OTP',
        description: 'Please enter the OTP you received.',
      });
      return;
    }
    setLoading(true);
    try {
      await window.confirmationResult.confirm(otp);
      toast({
        title: 'Login Successful',
        description: 'Redirecting to your dashboard...',
      });
      router.push('/patient/dashboard');
    } catch (error: any) {
      // Avoid console.error for handled errors to prevent Next.js overlay
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: 'The OTP is incorrect. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-secondary/50 p-4">
      {/* This div is the container for the invisible reCAPTCHA widget. */}
      <div ref={recaptchaContainerRef}></div>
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
              <Input 
                id="phone" 
                type="tel" 
                placeholder="+919876543210" 
                className={`font-body ${phoneError ? 'border-destructive' : ''}`}
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (phoneError) setPhoneError('');
                }}
                disabled={otpSent || loading}
              />
              <Button 
                variant="outline" 
                className="font-headline" 
                onClick={handleSendOtp} 
                disabled={loading || otpSent || !phone.trim()}
              >
                {loading && !otpSent ? <Loader2 className="animate-spin" /> : 'Send OTP'}
              </Button>
            </div>
             {phoneError ? (
                <p className="text-xs text-destructive font-body">{phoneError}</p>
             ) : (
                <p className="text-xs text-muted-foreground font-body">Enter number with country code.</p>
             )}
          </div>
          {otpSent && (
            <div className="space-y-2">
              <Label htmlFor="otp" className="font-headline">OTP</Label>
              <Input 
                id="otp" 
                type="text" 
                placeholder="Enter your 6-digit OTP" 
                className="font-body" 
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                disabled={loading}
              />
            </div>
          )}
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button 
            className="w-full font-headline" 
            onClick={handleLogin} 
            disabled={!otpSent || loading || !otp.trim()}
          >
            {loading && otpSent ? <Loader2 className="animate-spin" /> : 'Login'}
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
