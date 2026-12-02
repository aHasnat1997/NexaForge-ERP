import { Department, Designation, EmployeeType, GenderStatus, MaritalStatus, UserRole } from "@prisma/client";
import { TUploadedFile } from "./uploadedFile.type";

// user login type
export type TLogin = {
  email: string,
  password: string
};

// employee registration type
export type TEmployeeRegistration = {
  firstName: string,
  lastName: string,
  email: string,
  profileImage?: TUploadedFile,
  role: UserRole,
  employeeId: string,
  mobile: string,
  userName: string,
  dob: Date,
  maritalStatus: MaritalStatus,
  gender: GenderStatus,
  employeeType: EmployeeType,
  department: Department,
  designation: Designation,
  joiningDate: Date,
  officeLocation: string,
  nationality: string,
  street: string,
  city: string,
  state: string,
  zip: number,
  documents?: TUploadedFile[]
};

// client registration type
export type TClientRegistration = {
  firstName: string,
  lastName: string,
  email: string,
  profileImage?: TUploadedFile,
  role: UserRole,
  mobile: string,
  street: string,
  city: string,
  state: string,
  zip: number,
  documents?: TUploadedFile[]
};

// reset user password type
export type TResetPassword = {
  newPassword: string,
  oldPassword: string
};

// set new password type
export type TSetNewPassword = {
  newPassword: string,
  token: string
};
