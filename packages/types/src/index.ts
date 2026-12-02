// User & Auth
export type TUserRole = 'SUPER_ADMIN' | 'ADMIN' | 'PROJECT_MANAGER' | 'ENGINEER' | 'CLIENT';

export interface TUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: TUserRole;
  profileImage?: { url: string; publicId: string } | null;
  isActive: boolean;
}

// Enums
export type TProjectStatus = 'Completed' | 'In_Process' | 'ON_GOING';
export type TProjectType = 'CIVIL' | 'MARIN' | 'ENGINEERING';
export type TProductCategory = 'CIVIL' | 'MARIN' | 'ENGINEERING';
export type TEquipmentStatus = 'WORKING' | 'RUNNING' | 'STAND_BY' | 'BREAK_DOWN';
export type TRequisitionStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type TPaymentStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type TApplicationStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type TApplicationType =
  | 'LEAVE_APPLICATION'
  | 'RESIGNATION_APPLICATION'
  | 'TRANSFER_APPLICATION'
  | 'SALARY_ADVANCE'
  | 'LOAN_APPLICATION'
  | 'COMPLAINT_APPLICATION'
  | 'GRIEVANCE_APPLICATION'
  | 'EXPENSE_REIMBURSEMENT_APPLICATION';
export type TDepartment =
  | 'ADMIN'
  | 'CIVIL'
  | 'MARIN'
  | 'ENGINEERING'
  | 'SHIPBUILDING_AND_DOCKYARD'
  | 'SHIPPING';
export type TDesignation =
  | 'CEO'
  | 'PROJECT_MANAGER'
  | 'CIVIL_ENGINEER'
  | 'MARINE_ENGINEER'
  | 'MECHANICAL_ENGINEER'
  | 'SITE_ENGINEER'
  | 'ACCOUNTANT'
  | 'FINANCE_MANAGER'
  | string;
export type TEmployeeType =
  | 'FULL_TIME'
  | 'PART_TIME'
  | 'INTERN'
  | 'CONTRACTUAL'
  | 'FREELANCER'
  | 'PERMANENT'
  | 'TEMPORARY';
export type TMaritalStatus = 'MARRIED' | 'SINGLE';
export type TGenderStatus = 'MALE' | 'FEMALE' | 'OTHER';

// Entities
export interface TProject {
  id: string;
  projectName: string;
  department: TDepartment;
  clientId: string;
  createdBy: string;
  projectManagerId: string;
  startDate: string;
  estimatedEndDate: string;
  projectType: TProjectType;
  status: TProjectStatus;
  street: string;
  city: string;
  state: string;
  zip: number;
  createdAt: string;
  updatedAt: string;
}

export interface TProduct {
  id: string;
  equipmentId: string;
  equipmentName: string;
  category: TProductCategory;
  status: TEquipmentStatus;
  registrationNumber: string;
  ownerName: string;
  brandName: string;
  model: string;
  manufacturingYear: string;
  createdAt: string;
  updatedAt: string;
}

export interface TEmployee {
  id: string;
  employeeId: string;
  userId: string;
  mobile: string;
  userName: string;
  department: TDepartment;
  designation: TDesignation;
  employeeType: TEmployeeType;
  joiningDate: string;
  user: TUser;
}

export interface TPayment {
  id: string;
  projectId: string;
  requestEmployeeId: string;
  title: string;
  description: string;
  amount: number;
  status: TPaymentStatus;
  declineReason?: string;
  documents: { url: string; publicId: string }[];
  createdAt: string;
  updatedAt: string;
}

export interface TRequisition {
  id: string;
  projectId: string;
  requestEmployeeId: string;
  title: string;
  description: string;
  amount: number;
  status: TRequisitionStatus;
  declineReason?: string;
  documents: { url: string; publicId: string }[];
  createdAt: string;
  updatedAt: string;
}

export interface TApplication {
  id: string;
  applicationEmployeeId: string;
  subject: string;
  description: string;
  applicationType: TApplicationType;
  startDate: string;
  endDate: string;
  status: TApplicationStatus;
  declineReason?: string;
  createdAt: string;
  updatedAt: string;
}

// API Response
export interface TApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: {
    page: number;
    limit: number;
    total: number;
  };
}
