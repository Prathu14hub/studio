import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Stethoscope, BotMessageSquare } from 'lucide-react';
import { patients, doctors } from '@/lib/data';

export default function PatientDashboardPage() {
  const patient = patients[0];
  const availableDoctors = doctors.filter(d => d.isAvailable).length;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-headline font-bold">Welcome, {patient.name}!</h1>
        <p className="text-muted-foreground font-body">Here's a quick overview of your MediCheck dashboard.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-gradient-to-br from-primary/10 to-card transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Stethoscope className="h-6 w-6 text-primary" />
              Find a Doctor
            </CardTitle>
            <CardDescription className="font-body">
              {availableDoctors} doctors are available now.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4 font-body text-sm text-muted-foreground">
              Search for specialists, check their availability in real-time, and book an appointment token instantly.
            </p>
            <Button asChild className="font-headline">
              <Link href="/patient/dashboard/find-doctor">
                Search Doctors <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <BotMessageSquare className="h-6 w-6 text-primary" />
              AI Health Assistant
            </CardTitle>
            <CardDescription className="font-body">
              Have a question? Get instant help.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4 font-body text-sm text-muted-foreground">
              Our AI assistant can answer your health questions based on your medical history and provide guidance.
            </p>
            <Button asChild className="font-headline">
              <Link href="/patient/dashboard/ai-assistant">
                Ask AI <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
          <CardHeader>
            <CardTitle className="font-headline">Your Next Appointment</CardTitle>
            <CardDescription className="font-body">You have no upcoming appointments.</CardDescription>
          </CardHeader>
          <CardContent>
             <p className="font-body text-sm text-muted-foreground">
              Book a new appointment to see it here.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
