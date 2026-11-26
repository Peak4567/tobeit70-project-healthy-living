export type UserRole = "user" | "doctor" | "admin" | "patient" | "dentist";

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: "user" | "doctor" | "admin";
  avatar: string;
  phone: string;
  allergies?: string[];
  medicalSafetySummary?: string;
  socialSecurityBenefitRemaining: number;
  licenseNumber?: string;
  specialty?: string;
  clinic?: string;
}

export type ArchType = "upper" | "lower";
export type ToothSide = "left" | "right";

export interface ToothInfo {
  id: number;
  fdi: number;
  nameEn: string;
  nameTh: string;
  arch: ArchType;
  side: ToothSide;
  order: number;
}

export type TreatmentCategory = "medical" | "cosmetic";
export type TreatmentStatus = "Done" | "Pending";

export interface ComponentItem {
  name: string;
  quantity: string;
  cost: number;
}

export interface TreatmentRecord {
  id: string;
  toothNumber: number;
  toothName: string;
  category: TreatmentCategory;
  title: string;
  diagnosis: string;
  date: string;
  time: string;
  clinicName: string;
  dentistName: string;
  reservationId: string;
  status: TreatmentStatus;
  beforeTreatmentNote: string;
  afterTreatmentNote: string;
  componentsAndMedicine: ComponentItem[];
  totalCost: number;
}

export interface SymptomReport {
  id: string;
  toothNumber: number;
  toothName: string;
  symptoms: string[];
  painScale: number;
  note: string;
  createdAt: string;
  status: "Reported" | "Reviewed";
}

export interface Dentist {
  id: string;
  name: string;
  title: string;
  specialty: string;
  clinic: string;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  avatar: string;
  isOnline: boolean;
  priceRate: string;
}

export interface Clinic {
  id: string;
  name: string;
  distance: string;
  rating: number;
  reviewCount: number;
  address: string;
  services: string[];
  hours: string;
  phone: string;
  mapUrl: string;
  lat: number;
  lng: number;
  image: string;
}

export interface ChatMessage {
  id: string;
  sender: "patient" | "dentist";
  text: string;
  timestamp: string;
  attachedSummary?: {
    teeth: number[];
    symptoms: string[];
    allergies: string[];
  };
}

export interface Reservation {
  id: string;
  clinicId: string;
  clinicName: string;
  service: string;
  date: string;
  time: string;
  patientName: string;
  status: "Pending" | "Confirmed" | "Completed";
  attachedPassport: boolean;
  reportedTeeth: number[];
}
