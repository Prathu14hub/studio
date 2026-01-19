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

  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const recaptchaContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!auth || !recaptchaContainerRef.current) return;
    if (window.recaptchaVerifier) return;

    const recaptchaVerifier = new RecaptchaVerifier(auth, recaptchaContainerRef.current, {
      'size': 'invisible',
      'callback': (response: any) => {
        // reCAPTCHA solved, you can now trigger the phone number sign-in.
      }
    });
    window.recaptchaVerifier = recaptchaVerifier;

  }, [auth]);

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
      console.error("Error sending OTP:", error);
      
      // Reset reCAPTCHA on any error to allow retries
      if (window.grecaptcha && window.recaptchaVerifier) {
        window.recaptchaVerifier.render().then(widgetId => {
          if (window.grecaptcha) {
            window.grecaptcha.reset(widgetId);
          }
        }).catch(resetError => {
            console.error("Failed to reset reCAPTCHA:", resetError);
            toast({
              variant: 'destructive',
              title: 'A temporary error occurred',
              description: 'Please refresh the page and try again.',
            });
        });
      }

      if (error.code === 'auth/invalid-phone-number') {
        setPhoneError("Invalid format. Please include the country code (e.g., +15551234567).");
      } else {
        let description = 'Could not send OTP. Please check the number or try again later.';
        if (error.code === 'auth/billing-not-enabled') {
          description = "Phone number sign-in is a premium feature. To use it, please enable billing on your Firebase project in the Firebase console.";
        }
        toast({
          variant: 'destructive',
          title: 'Error Sending OTP',
          description: description,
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
      console.error("Error verifying OTP:", error);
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
                placeholder="+15551234567" 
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
                <p className="text-xs text-muted-foreground font-body">Enter number with country code (e.g., +15551234567).</p>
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
