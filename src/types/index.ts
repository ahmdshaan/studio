export type OrganizationType = "Resort" | "Guest House" | "Safari" | "Dive Center" | "Individual";

export interface Organization {
  id: string;
  name: string;
  type: OrganizationType;
  contactName: string;
  contactNumber: string;
  email: string;
  tokenQuota: number;
}

export interface TourGuide {
  id: string;
  name: string;
  formNumber: string;
  idOrPpNo: string;
  organizationId: string; 
  expiryDate: string; // Using string for date to simplify client/server transfer
  contactNo: string;
  email: string;
}

export interface Ranger {
  id: string;
  name: string;
  rangerIdNo: string;
  mobileNo: string;
}

export interface TokenPurchase {
  id: string;
  invoiceNumber: string;
  organizationId: string;
  tokenType: "Local" | "Foreign";
  date: string; // Using string for date
  amount: number;
}

export interface Vessel {
    id: string;
    name: string;
}

export interface DailyReportVessel {
  vesselName: string;
  organizationId: string;
  tourGuideId: string;
  localVisitors: number;
  foreignVisitors: number;
}

export interface DailyReportDifficulty {
  problem: string;
  solution: string;
}

export interface DailyReport {
  id: string;
  reportNo: string;
  rangerId: string;
  submissionDateTime: string; // Using string for date
  vessels: DailyReportVessel[];
  sightings: {
    mantas: number;
    whaleSharks: number;
  };
  difficultiesFaced: DailyReportDifficulty[];
  signature: string; // Base64
}
