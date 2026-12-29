export type AppRoute =
  | 'home'
  | 'tests'
  | 'rates'
  | 'book'
  | 'reports'
  | 'about'
  | 'contact'
  | 'admin';

export type TestCategory = 'hematology' | 'diabetes' | 'thyroid' | 'cardiac';

export interface DiagnosticTest {
  id: string;
  code: string;
  name: string;
  shortName: string;
  category: TestCategory;
  sampleType: string;
  fastingLabel: string;
  fastingRequired: boolean;
  homePickupEligible: boolean;
  turnaround: string;
  price: number;
  description: string;
  directoryDescription: string;
  methodology: string;
  clinicalUse: string;
  preparation: string;
  searchTerms: string;
  isPackage?: boolean;
  biomarkerCount?: number;
  featured?: boolean;
  highlights?: string[];
}

export type BookingChannel = 'Home Pickup' | 'Lab Walk-In';

export type BookingStatus =
  | 'Scheduled'
  | 'Phlebotomist En Route'
  | 'In Analyzer'
  | 'Report Ready'
  | 'Hemolyzed · Recollect';

export interface BookingRecord {
  id: string;
  patientName: string;
  dob: string;
  phone: string;
  email: string;
  items: { name: string; price: number }[];
  totalAmount: number;
  channel: BookingChannel;
  date: string;
  timeSlot: string;
  address: string;
  status: BookingStatus;
  createdAt: string;
  phlebotomist?: string;
}

export type BiomarkerFlag = 'Normal' | 'Borderline Low' | 'Elevated' | 'Critical';

export interface BiomarkerResult {
  name: string;
  result: string;
  unit: string;
  referenceRange: string;
  flag: BiomarkerFlag;
}

export interface DiagnosticReport {
  id: string;
  patientName: string;
  dob: string;
  phoneLast4: string;
  panelName: string;
  collectedDate: string;
  reportedDate: string;
  reviewedBy: string;
  status: 'Verified' | 'Pending Sign-Off';
  biomarkers: BiomarkerResult[];
  clinicalNotes?: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  emailOrPhone: string;
  inquiryType: string;
  message: string;
  submittedAt: string;
  status: 'New' | 'In Review' | 'Resolved';
}
