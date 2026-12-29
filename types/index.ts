import { Department, BannerImage} from "@/lib/generated/prisma/client";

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

//each review: want its id, rating, reviewDate, etc.
//look at patient testimonial card/component to determine
export interface DoctorReview {
    id: string;
    rating: number | null; //rating optional in schema
    reviewDate: string;
    testimonialText: string;
    patientName: string;
    patientImage: string | null;

}

export interface BannerImageData extends BannerImage {};

