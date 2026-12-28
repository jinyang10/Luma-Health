"use server";

import { prisma } from "@/db/prisma";
import { Role } from "@/lib/generated/prisma/enums";
import { ServerActionResponse, DoctorSummary } from "@/types";

export async function getOurDoctors(): Promise<
  ServerActionResponse<DoctorSummary[]>
> {
  try {
    // Query users with the DOCTOR role who have an active doctor profile
    const doctors = await prisma.user.findMany({
      where: {
        role: Role.DOCTOR,
        doctorProfile: {
          isActive: true,
        },
      },
      select: {
        id: true,
        name: true,
        image: true,
        doctorProfile: {
          select: {
            specialty: true,
            rating: true,
            reviewCount: true,
          },
        },
      },
      orderBy: {
        doctorProfile: {
          rating: "desc",
        },
      },
    });

    // Map directly to DoctorSummary, preserving null for missing optional fields
    const formattedDoctors: DoctorSummary[] = doctors.map((doctor) => ({
      id: doctor.id,
      name: doctor.name ?? null,
      specialty: doctor.doctorProfile?.specialty ?? null,
      rating: doctor.doctorProfile?.rating ?? null,
      reviewCount: doctor.doctorProfile?.reviewCount ?? null,
      imageUrl: doctor.image ?? null,
    }));

    return {
      success: true,
      message: "Doctors fetched successfully.",
      data: formattedDoctors,
    };
  } catch (error) {
    console.error("Error fetching doctors:", error);
    return {
      success: false,
      error: "Failed to fetch doctors.",
      errorType: "SERVER_ERROR",
    };
  }
}
