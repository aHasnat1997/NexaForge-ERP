import { Department, Designation, EmployeeType, GenderStatus, MaritalStatus, Projects } from "@prisma/client";
import { TUploadedFile } from "./uploadedFile.type";

export type TAdminUpdate = {
  mobile: string,
  userName: string,
  dob: string,
  maritalStatus: MaritalStatus,
  gender: GenderStatus,
  employeeType: EmployeeType,
  department: Department,
  designation: Designation,
  officeLocation: string,
  nationality: string,
  street: string,
  city: string,
  state: string,
  zip: number,
  documents: TUploadedFile[]
  user: {
    firstName: string,
    lastName: string,
    profileImage?: TUploadedFile
  }
};

export type TAdminScheduleCreate = {
  title: string,
  note: string,
  startDate: Date,
  endDate: Date
};
