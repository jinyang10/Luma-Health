import { getOurDoctors } from "@/lib/actions/doctor.actions";
import DoctorCard from "../molecules/doctorcard";
import { DoctorSummary } from "@/types";

export default async function OurDoctors() {
  let doctorsToDisplay: DoctorSummary[] = [];
  let fetchError: string | null = null;
  
  try {
    const response = await getOurDoctors();
    if (response.success && response.data) {
      doctorsToDisplay = response.data;
    } else {
      fetchError = response.error || "Could not load doctors at this time";

    }
  } catch (error) {
    const message = error instanceof Error
      ? error.message : "Unknown error occurred";
    fetchError = message;
  }
  



  return (
    <section className="w-full">
      {/* Section Header */}
      <h2 className="text-text-title mb-8 text-center">
        Our Doctors
      </h2>

      {/* Fallback states for error or empty data */}
      {fetchError ? (
        <p className="text-center text-red-500 py-4">
          {fetchError}
        </p>
      ) : doctorsToDisplay.length === 0 ? (
        <p className="text-center text-text-body-subtle py-4">
          No doctors are currently available.
        </p>
      ) : (

        /* Responsive Grid Layout */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full justify-items-center">
          {doctorsToDisplay.map((doctor) => (
            <DoctorCard
              key={doctor.id}
              id={doctor.id}
              name={doctor.name || "Dr. Anonymous"}
              specialty={doctor.specialty || "N/A"}
              rating={doctor.rating || 0}
              reviewCount={doctor.reviewCount ?? 0}
              imageUrl={doctor.imageUrl ?? ""}
            />
          ))}
        </div>
      )}
    </section>
  );
}