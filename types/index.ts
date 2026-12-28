import { Department, DoctorProfile } from "@/lib/generated/prisma/client";

export interface ServerActionResponse<T = any> {
    success: boolean;
    message?: string;
    data?: T;
    error?: string;
    errorType?: string;

}

export interface DepartmentData extends Department{}

export type DoctorSummary = {
    id:string;
    name: string | null;
    specialty: string | null;
    rating: number | null;
    reviewCount: number | null;
    imageUrl: string | null;
}

