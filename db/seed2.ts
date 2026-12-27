import "dotenv/config";
import { prisma } from "./prisma";
import { AppointmentStatus, PatientType } from "@/lib/generated/prisma/enums";
import {
  doctorProfiles,
  appointments,
  patient1Id,
  doctor1Id,
} from "@/db/dummydata2";


async function main() {
  console.log("Starting step 2 database seed...");

  // 1. Seed Doctor Profiles
  const createdProfiles = await prisma.doctorProfile.createMany({
    data: doctorProfiles,
    skipDuplicates: true, // Checks unique userId so it is safe to re-run
  });
  console.log(`Seeded ${createdProfiles.count} doctor profiles.`);

  // 2. Seed 10 Appointments (all between patient1Id and doctor1Id, all COMPLETED)
  const appointmentData = appointments.map((apt) => ({
    ...apt,
    doctorId: doctor1Id,
    userId: patient1Id,
    patientType: apt.patientType as PatientType,
    status: AppointmentStatus.COMPLETED,
  }));

  const createdAppointments = await prisma.appointment.createMany({
    data: appointmentData,
  });
  console.log(`Seeded ${createdAppointments.count} completed appointments.`);

  console.log("Step 2 seed completed successfully.");
}

main()
  .catch((error) => {
    console.error("Error seeding doctor profiles and appointments:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });