import ReviewCard from "../molecules/review";
//import { testimonialData } from "@/db/dummydata";
import { getDoctorTestimonials } from "@/lib/actions/review.actions";
import { DoctorReview } from "@/types";

// interface ReviewData {
//     id: string;
//     patientName: string;
//     rating: number;
//     patientImage?: string;
//     testimonialText: string;
//     reviewDate: string;
// }

export default async function PatientTestimonials() {

    let doctorTestimonials: DoctorReview[] = [];
    let fetchError: string | null = null;


    try {
        const result = await getDoctorTestimonials();

        if (result.success && result.data) {
            doctorTestimonials = result.data;
        } else {
            fetchError = result.error || "could not load testimonials at this time";

        }
    } catch (error) {
        const message =
            error instanceof Error ? error.message : "An unknown error occurred";
        fetchError = message;
    }


    return (
        <section className="w-full">
            {/* Section Header */}
            <h2 className="text-text-title mb-8 text-center ">
                Patient Testimonials
            </h2>

            {fetchError ? (
                <div className="text-center text-red-500 py-4">
                    {fetchError}
                </div>
            ) : doctorTestimonials.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full justify-items-center mb-6">
                    {doctorTestimonials.map((testimonial) => (
                        <ReviewCard
                            key={testimonial.id}
                            id={testimonial.id}
                            name={testimonial.patientName}
                            avatarUrl={testimonial.patientImage || ""}
                            rating={testimonial.rating!}
                            testimonial={testimonial.testimonialText}
                            date={testimonial.reviewDate}
                        />
                    ))}
                </div>) : (
                <div className="text-gray-500 text-center"> No Patient Reviews yet </div>
            )

            }
        </section>
    );
}