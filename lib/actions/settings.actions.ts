"use server";

import { prisma } from "@/db/prisma";
import { ServerActionResponse, DepartmentData, BannerImageData } from "@/types";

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

export async function getBanners(): Promise<
  ServerActionResponse<BannerImageData[]>
> {
  try {
    // Fetch all banner images sorted by display order
    const banners = await prisma.bannerImage.findMany({
      orderBy: {
        order: "asc",
      },
    });

    return {
      success: true,
      message: "Banners fetched successfully.",
      data: banners,
    };
  } catch (error) {
    console.error("Error fetching banners:", error);

    return {
      success: false,
      error:
        error instanceof Error
          ? error.message  
          : "Unknown error fetching banners",
      errorType: "SERVER_ERROR",
    };
  }
}
