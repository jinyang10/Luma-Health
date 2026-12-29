"use server";

import { prisma } from "@/db/prisma";
import { ServerActionResponse, DoctorReview } from "@/types";
import { getAppTimeZone } from "../config";
import { format, toZonedTime } from "date-fns-tz";

export async function getDoctorTestimonials(): Promise<
  ServerActionResponse<DoctorReview[]>
> {
  try {
    const timeZone = getAppTimeZone();

    const testimonials = await prisma.doctorTestimonial.findMany({
      select: {
        testimonialId: true,
        rating: true,
        testimonialText: true,
        createdAt: true,
        patient: {
          select: {
            name: true,
            image: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const formattedReviews: DoctorReview[] = testimonials.map((review) => {
      const utcDate = review.createdAt;

      // Convert the UTC database timestamp to the application timezone
      // stored in .env
      const zonedDate = toZonedTime(utcDate, timeZone);

      //format the zoned date into a readable string (i.e., 25 Dec 2023)
      const reviewDate = format(zonedDate, "MMMM d, yyyy 'at' hh:mm a", { timeZone });

      return {
        id: review.testimonialId,
        rating: review.rating,
        reviewDate,
        testimonialText: review.testimonialText,
        patientName: review.patient.name,
        patientImage: review.patient.image,
      };
    });

    return {
      success: true,
      message: "Testimonials fetched successfully.",
      data: formattedReviews,
    };
  } catch (error) {
    console.error("Error fetching doctor testimonials:", error);
    const errorMessage =
      error instanceof Error ? error.message : "An unexpected error occurred";
    return {
      success: false,
      error: errorMessage || "Failed to fetch testimonials.",
      errorType: "SERVER_ERROR",
    };
  }
}
