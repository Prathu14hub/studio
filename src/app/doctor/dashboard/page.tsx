import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, UserCheck } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const patients = [
    { token: 1, name: 'Alice Johnson' },
    { token: 2, name: 'Bob Williams' },
    { token: 3, name: 'Charlie Brown' },
];

export default function DoctorDashboardPage() {
  return (
    <div>
        <h1 className="text-3xl font-headline font-bold mb-2">Patient Queue</h1>
        <p className="text-muted-foreground font-body mb-8">Manage your patient appointments for today.</p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
            <Card className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <CardHeader>
                    <CardTitle className="font-headline">Current Patient</CardTitle>
                    <CardDescription className="font-body">Token #1 - Alice Johnson</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button className="w-full font-headline">
                        <UserCheck className="mr-2 h-4 w-4" /> Mark as Complete
                    </Button>
                </CardContent>
            </Card>
            <Card className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <CardHeader>
                    <CardTitle className="font-headline">Next Patient</CardTitle>
                    <CardDescription className="font-body">Token #2 - Bob Williams</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button variant="outline" className="w-full font-headline">
                        <Phone className="mr-2 h-4 w-4" /> Call Patient
                    </Button>
                </CardContent>
            </Card>
             <Card className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <CardHeader>
                    <CardTitle className="font-headline">Tokens Booked</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-4xl font-bold">15 / 20</p>
                </CardContent>
            </Card>
        </div>
        
        <Card className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <CardHeader>
                <CardTitle className="font-headline">Today's Appointments</CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[100px]">Token</TableHead>
                            <TableHead>Patient Name</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {patients.map(p => (
                             <TableRow key={p.token} className={p.token === 1 ? 'bg-secondary' : ''}>
                                <TableCell className="font-medium">{p.token}</TableCell>
                                <TableCell>{p.name}</TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="icon">
                                        <Phone className="h-4 w-4" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>

    </div>
  );
}
