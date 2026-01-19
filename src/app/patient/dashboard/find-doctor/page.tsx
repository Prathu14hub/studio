'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { MapPin, Hospital, GraduationCap, CheckCircle, XCircle, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { doctors, Doctor } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

function DoctorCard({ doctor }: { doctor: Doctor }) {
  const { toast } = useToast();
  const [booked, setBooked] = useState(doctor.bookedTokens);
  const tokensAvailable = doctor.totalTokens - booked;

  const handleBookToken = () => {
    if (tokensAvailable > 0) {
      setBooked(b => b + 1);
      toast({
        title: 'Token Booked!',
        description: `Your appointment token with ${doctor.name} has been confirmed.`,
      });
    }
  };

  return (
    <Card className="flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
      <CardHeader className="flex flex-row items-start gap-4">
        <Image
          src={doctor.avatarUrl}
          alt={`Portrait of ${doctor.name}`}
          width={80}
          height={80}
          className="rounded-full border-2 border-primary"
          data-ai-hint="doctor portrait"
        />
        <div className="flex-1">
          <CardTitle className="font-headline text-xl">{doctor.name}</CardTitle>
          <div className="text-sm text-muted-foreground font-body space-y-1 mt-1">
            <p className="flex items-center gap-2"><GraduationCap className="w-4 h-4" /> {doctor.specialty}</p>
            <p className="flex items-center gap-2"><Hospital className="w-4 h-4" /> {doctor.hospital}</p>
            <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {doctor.location}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex justify-between items-center p-3 rounded-lg bg-secondary">
          <div className="flex items-center gap-2">
            {doctor.isAvailable ? (
              <>
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-bold font-body text-green-700">Available Today</span>
              </>
            ) : (
              <>
                <XCircle className="w-5 h-5 text-red-600" />
                <span className="font-bold font-body text-red-700">On Leave</span>
              </>
            )}
          </div>
          {doctor.isAvailable && (
             <Badge variant={tokensAvailable > 0 ? "default" : "destructive"}>
                {tokensAvailable} Tokens Left
            </Badge>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full font-headline"
          onClick={handleBookToken}
          disabled={!doctor.isAvailable || tokensAvailable === 0}
        >
          {doctor.isAvailable ? (tokensAvailable > 0 ? 'Book Token' : 'Tokens Full') : 'Unavailable'}
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function FindDoctorPage() {
  const router = useRouter();
  const locations = [...new Set(doctors.map(d => d.location))];
  const specialties = [...new Set(doctors.map(d => d.specialty))];

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <Button variant="outline" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back</span>
        </Button>
        <div>
          <h1 className="text-3xl font-headline font-bold">Find a Doctor</h1>
          <p className="text-muted-foreground font-body">Filter by location and specialty to find the right doctor for you.</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 mb-8 p-4 bg-card rounded-lg border">
        <Select>
          <SelectTrigger className="w-full md:w-[200px] font-body">
            <SelectValue placeholder="Select Location" />
          </SelectTrigger>
          <SelectContent>
            {locations.map(loc => (
              <SelectItem key={loc} value={loc}>{loc}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-full md:w-[200px] font-body">
            <SelectValue placeholder="Select Specialty" />
          </SelectTrigger>
          <SelectContent>
            {specialties.map(spec => (
              <SelectItem key={spec} value={spec}>{spec}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button className="w-full md:w-auto font-headline">Search</Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
        {doctors.map(doctor => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </div>
  );
}
