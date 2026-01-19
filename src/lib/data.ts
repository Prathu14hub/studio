export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  hospital: string;
  location: string;
  isAvailable: boolean;
  avatarUrl: string;
  totalTokens: number;
  bookedTokens: number;
};

export type Prescription = {
  id: string;
  date: string;
  doctorName: string;
  hospital: string;
  details: string;
  imageUrl?: string;
};

export type MedicalHistory = {
  patientId: string;
  prescriptions: Prescription[];
};

export type Patient = {
  id: string;
  name: string;
  phone: string;
};

export const doctors: Doctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. John Doe',
    specialty: 'Cardiologist',
    hospital: 'City General Hospital',
    location: 'New York',
    isAvailable: true,
    avatarUrl: 'https://picsum.photos/seed/doc1/400/400',
    totalTokens: 20,
    bookedTokens: 15,
  },
  {
    id: 'doc-2',
    name: 'Dr. Jane Smith',
    specialty: 'Pediatrician',
    hospital: 'Sunshine Children Clinic',
    location: 'Los Angeles',
    isAvailable: true,
    avatarUrl: 'https://picsum.photos/seed/doc2/400/400',
    totalTokens: 15,
    bookedTokens: 5,
  },
  {
    id: 'doc-3',
    name: 'Dr. Robert Brown',
    specialty: 'Dermatologist',
    hospital: 'City General Hospital',
    location: 'New York',
    isAvailable: false,
    avatarUrl: 'https://picsum.photos/seed/doc3/400/400',
    totalTokens: 25,
    bookedTokens: 25,
  },
  {
    id: 'doc-4',
    name: 'Dr. Emily White',
    specialty: 'Neurologist',
    hospital: 'Westside Medical Center',
    location: 'Chicago',
    isAvailable: true,
    avatarUrl: 'https://picsum.photos/seed/doc4/400/400',
    totalTokens: 10,
    bookedTokens: 9,
  },
];

export const patients: Patient[] = [
  {
    id: 'pat-1',
    name: 'Alice Johnson',
    phone: '+11234567890',
  },
];

export const medicalHistory: MedicalHistory = {
  patientId: 'pat-1',
  prescriptions: [
    {
      id: 'rx-1',
      date: '2023-10-15',
      doctorName: 'Dr. Jane Smith',
      hospital: 'Sunshine Children Clinic',
      details: 'Follow-up for seasonal allergies. Prescribed antihistamines.',
      imageUrl: 'https://picsum.photos/seed/rx1/600/800',
    },
    {
      id: 'rx-2',
      date: '2023-05-20',
      doctorName: 'Dr. Robert Brown',
      hospital: 'City General Hospital',
      details: 'Annual skin check-up. No issues found.',
    },
  ],
};
