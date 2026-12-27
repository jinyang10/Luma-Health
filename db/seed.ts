import "dotenv/config";
import { prisma } from "./prisma";
import {
  users,
  departments,
  bannerImages,
  appSettings,
  workingDays,
} from "@/db/dummydata2";


async function main() {
  console.log("Starting database seed...");
  
  // 1. Seed Users
  const createdUsers = await prisma.user.createMany({
    data: users,
    skipDuplicates: true, // Prevents errors if run more than once (checks unique email)
  });
  console.log(`Seeded ${createdUsers.count} users.`);

  // 2. Seed Departments
  const createdDepartments = await prisma.department.createMany({
    data: departments,
    skipDuplicates: true, // Checks unique name
  });
  console.log(`Seeded ${createdDepartments.count} departments.`);

  // 3. Seed Banner Images
  const createdBanners = await prisma.bannerImage.createMany({
    data: bannerImages,
    skipDuplicates: true, // Checks unique fileKey
  });
  console.log(`Seeded ${createdBanners.count} banner images.`);

  // 4. Seed App Settings (single global record)
  await prisma.appSettings.upsert({
    where: { id: appSettings.id },
    update: {}, // Keep existing settings if already present
    create: appSettings,
  });
  console.log("Seeded global app settings.");

  // 5. Seed Working Days
  const createdWorkingDays = await prisma.workingDay.createMany({
    data: workingDays,
    skipDuplicates: true, // Checks unique dayOfWeek
  });
  console.log(`Seeded ${createdWorkingDays.count} working days.`);

  console.log("Database seed completed successfully.");
}

main()
  .catch((error) => {
    console.error("Error seeding database:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });