import { Department } from "@/lib/generated/prisma/client";

export interface ServerActionResponse<T = any> {
    success: boolean;
    message?: string;
    data?: T;
    error?: string;
    errorType?: string;

}

export interface DepartmentData extends Department{}


