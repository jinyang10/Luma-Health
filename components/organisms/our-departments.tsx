import DepartmentCard from "@/components/molecules/departmentcard";
// import allDummyData from "@/db/dummydata";
import { getDepartments } from "@/lib/actions/settings.actions";
import { DepartmentData } from "@/types";

// interface DepartmentData {
//   id: string;
//   name: string;
//   iconName: string;
// }

export default async function DepartmentsSection() {

  // const { departments } = allDummyData;

  let departments: DepartmentData[] = [];
  let fetchError: string | null = null;

  //try fetching the departments from database
  try {
    const result = await getDepartments();
    if (result.success && result.data) {
      departments = result.data.departments;
    } else {
      fetchError = result.error || "failed to load departments"
    }

  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error occurred";
    fetchError = message;
  }

  return (
    <section className="w-full">
      <h2 className="text-center text-text-title mb-8">Our Departments</h2>

      {fetchError ? (
        <p className="text-center text-red-500 py-4">
          {fetchError}
        </p>
      ) :
        departments.length === 0 ? (
          <div className="text-grey-500 py-4 text-center">
            No departments found
          </div>
        ) : (
          /* One column on mobile; from md upward, fit as many columns as
             possible, each at least 176px wide and sharing remaining space. */
          <div className="grid grid-cols-1 md:grid-cols-[repeat(auto-fit,minmax(176px,1fr))] gap-8 justify-center">
            {departments.map((dept) => (
              <DepartmentCard
                key={dept.id}
                id={dept.id}
                name={dept.name}
                iconName={dept.iconName}
              />
            ))}
          </div>
        )}
    </section>
  );
}