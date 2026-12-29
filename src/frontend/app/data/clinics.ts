// Artificial data, used until the pages call the WebAPI.
// Same fields as ClinicResponse in the WebAPI, without createdAt.
export type Clinic = {
  id: string;
  name: string;
  address: string;
  city: string;
  phoneNumber: string | null;
  email: string | null;
  website: string | null;
};

export const clinics: Clinic[] = [
  {
    id: "00000000-0000-0000-0000-000000000001",
    name: "Activ Kineto",
    address: "Strada Exemplu 12",
    city: "Cluj-Napoca",
    phoneNumber: "0700 000 001",
    email: "contact@activ-kineto.example",
    website: "https://activ-kineto.example",
  },
  {
    id: "00000000-0000-0000-0000-000000000002",
    name: "Centrul Mișcarea",
    address: "Bulevardul Exemplu 45",
    city: "București",
    phoneNumber: "0700 000 002",
    email: "contact@miscarea.example",
    website: null,
  },
  {
    id: "00000000-0000-0000-0000-000000000003",
    name: "Echilibru Fizioterapie",
    address: "Strada Model 7",
    city: "Timișoara",
    phoneNumber: "0700 000 003",
    email: null,
    website: "https://echilibru.example",
  },
  {
    id: "00000000-0000-0000-0000-000000000004",
    name: "Kineto Vital",
    address: "Strada Test 103",
    city: "București",
    phoneNumber: null,
    email: "contact@kineto-vital.example",
    website: "https://kineto-vital.example",
  },
  {
    id: "00000000-0000-0000-0000-000000000005",
    name: "Pas cu Pas Recuperare",
    address: "Aleea Exemplu 3",
    city: "Iași",
    phoneNumber: "0700 000 005",
    email: null,
    website: null,
  },
  {
    id: "00000000-0000-0000-0000-000000000006",
    name: "Reabilitare Carpați",
    address: "Strada Model 28",
    city: "Brașov",
    phoneNumber: "0700 000 006",
    email: "contact@reabilitare-carpati.example",
    website: "https://reabilitare-carpati.example",
  },
];
