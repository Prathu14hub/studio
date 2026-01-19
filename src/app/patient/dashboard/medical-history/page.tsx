'use client';

import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { medicalHistory } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { Upload, Stethoscope, Hospital, ArrowLeft } from 'lucide-react';
import Image from 'next/image';

export default function MedicalHistoryPage() {
  const { toast } = useToast();
  const router = useRouter();

  const handleUpload = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fileInput = form.querySelector('input[type="file"]') as HTMLInputElement;

    if (fileInput.files && fileInput.files.length > 0) {
      toast({
        title: 'Upload Successful',
        description: 'Your prescription has been added to your medical history.',
      });
      form.reset();
    } else {
      toast({
        title: 'Upload Failed',
        description: 'Please select a file to upload.',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <div className="flex items-center gap-4 mb-8">
            <Button variant="outline" size="icon" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back</span>
            </Button>
            <div>
              <h1 className="text-3xl font-headline font-bold">Medical History</h1>
              <p className="text-muted-foreground font-body">A record of your past consultations and prescriptions.</p>
            </div>
        </div>
        
        <div className="space-y-6">
          {medicalHistory.prescriptions.map((p) => (
            <Card key={p.id}>
              <CardHeader>
                <CardTitle className="font-headline">Consultation on {new Date(p.date).toLocaleDateString()}</CardTitle>
                 <div className="text-sm text-muted-foreground font-body space-y-1 pt-2">
                    <p className="flex items-center gap-2"><Stethoscope className="w-4 h-4" /> {p.doctorName}</p>
                    <p className="flex items-center gap-2"><Hospital className="w-4 h-4" /> {p.hospital}</p>
                  </div>
              </CardHeader>
              <CardContent className="flex flex-col sm:flex-row gap-6">
                <div className="flex-1">
                  <h4 className="font-headline font-semibold">Details</h4>
                  <p className="font-body text-muted-foreground mt-1">{p.details}</p>
                </div>
                {p.imageUrl && (
                  <div className="sm:w-1/3">
                    <h4 className="font-headline font-semibold mb-2">Prescription Image</h4>
                    <div className="aspect-w-3 aspect-h-4 overflow-hidden rounded-lg border">
                         <Image
                           src={p.imageUrl}
                           alt="Prescription"
                           width={300}
                           height={400}
                           className="object-cover"
                           data-ai-hint="prescription document"
                         />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <Card className="sticky top-6">
          <CardHeader>
            <CardTitle className="font-headline">Upload Prescription</CardTitle>
            <CardDescription className="font-body">Add a new prescription image to your history.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleUpload} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="prescription-file" className="font-headline">Prescription File</Label>
                <div className="flex items-center gap-2 rounded-md border border-input p-2">
                  <Upload className="h-4 w-4 text-muted-foreground"/>
                  <Input id="prescription-file" type="file" accept="image/*" className="border-0 p-0 h-auto file:font-headline file:text-foreground" />
                </div>
              </div>
              <Button type="submit" className="w-full font-headline">
                <Upload className="mr-2 h-4 w-4" /> Upload
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
