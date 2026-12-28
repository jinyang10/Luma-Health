"use server";

import { prisma } from "@/db/prisma";
import { ServerActionResponse, DepartmentData } from "@/types";

interface GetDepartmentData {
  departments: DepartmentData[];
}

export async function getDepartments(): Promise<
  ServerActionResponse<GetDepartmentData>
> {
  try {
    // Fetch all departments ordered alphabetically by name
    const departments = await prisma.department.findMany({
      orderBy: {
        name: "asc",
      },
    });

    return {
      success: true,
      message: "Departments fetched successfully.",
      data: { departments },
    };
  } catch (error) {
    console.error("Error fetching departments:", error);
    
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Unknown error fetching departments",
      errorType: "SERVER_ERROR",
    };
  }
}
