//represents our homepage

import Image from "next/image";
import Header from "@/components/organisms/header";
import DepartmentsSection from "@/components/organisms/our-departments";
import OurDoctors from "@/components/organisms/our-doctors";
import PatientTestimonials from "@/components/organisms/patient-testimonials";
import HomeBanner from "@/components/molecules/home-banner";

//use flower brackets for { Button } since 
// Button component in button.tsx is a non-default export
import { Button } from '@/components/ui/button';


export default function Home() {
  return (
    <div>
      <HomeBanner />
      {/* if extra space on screen, center this div = mx auto
      want this div to take complete width = w-full*/}
      <div className="flex flex-col p-8 max-w-7xl gap-16 mx-auto w-full">

        <div>
          <p className="mt-4 mb-12 body-regular text-text-body-subtle max-w-3xl mx-auto text-center">
            Welcome to Luma Health, where experienced physicians across
            multiple medical specialties provide expert consultations,
            accurate diagnoses, and personalized treatment plans in one
            convenient location.
          </p>

          <DepartmentsSection />
          
        </div>

        {/* need id for the div so when 'book appointment' button pressed it scrolls here */}
        <div id="our-doctors">
          <OurDoctors />
        </div>



        <PatientTestimonials />


      </div>

    </div>
  );
}
