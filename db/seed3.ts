import "dotenv/config";
import { prisma } from "./prisma";
import { testimonials } from "@/db/dummydata2";


async function main() {
  console.log("Starting step 3 database seed...");

  // Insert 10 testimonials (one per appointment)
  const createdTestimonials = await prisma.doctorTestimonial.createMany({
    data: testimonials,
    skipDuplicates: true, // Checks unique appointmentId so it is safe to re-run
  });

  console.log(`Seeded ${createdTestimonials.count} testimonials.`);
  console.log("Step 3 seed completed successfully.");
}

main()
  .catch((error) => {
    console.error("Error seeding testimonials:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });