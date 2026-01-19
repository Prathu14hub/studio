'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Siren, Loader2, Hospital, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function EmergencyPage() {
  const [loading, setLoading] = useState(false);
  const [hospitals, setHospitals] = useState<string[]>([]);
  const { toast } = useToast();
  const router = useRouter();

  const findHospitals = () => {
    setLoading(true);
    setHospitals([]);

    if (!navigator.geolocation) {
      toast({
        title: "Geolocation not supported",
        description: "Your browser does not support location services.",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        // In a real app, you would use position.coords.latitude and position.coords.longitude
        // to query a mapping API for nearby hospitals. Here we just simulate it.
        setTimeout(() => {
          setHospitals(['City General Hospital (2.1 miles)', 'Sunshine Children Clinic (3.5 miles)', 'Westside Medical Center (5.8 miles)']);
          setLoading(false);
          toast({
            title: "Found nearby hospitals!",
            description: "Displaying the closest hospitals to your location.",
          });
        }, 1500);
      },
      (error) => {
        toast({
          title: "Location Access Denied",
          description: "Please allow location access to find nearby hospitals.",
          variant: "destructive",
        });
        setLoading(false);
      }
    );
  };

  return (
    <div>
      <div className="relative flex items-center justify-center mb-8 text-center">
        <Button variant="outline" size="icon" className="absolute left-0" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back</span>
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-headline font-bold">Emergency Center</h1>
          <p className="text-muted-foreground font-body">In case of an emergency, find the nearest hospital quickly.</p>
        </div>
      </div>

      <Card className="max-w-2xl mx-auto">
        <CardHeader className="items-center">
          <Siren className="w-16 h-16 text-destructive mb-4" />
          <CardTitle className="font-headline text-2xl">Find Nearest Hospital</CardTitle>
          <CardDescription className="font-body">We'll use your current location to find help.</CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <Button
            size="lg"
            className="font-headline w-full sm:w-auto"
            onClick={findHospitals}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Searching...
              </>
            ) : 'Find Help Now'}
          </Button>
          
          {hospitals.length > 0 && (
            <div className="mt-6 text-left">
              <h3 className="font-headline font-semibold mb-2">Nearby Hospitals:</h3>
              <ul className="space-y-2">
                {hospitals.map((hospital, index) => (
                  <li key={index} className="flex items-center gap-3 p-2 bg-secondary rounded-md">
                    <Hospital className="h-5 w-5 text-primary" />
                    <span className="font-body">{hospital}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
