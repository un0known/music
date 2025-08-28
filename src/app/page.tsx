import FeaturedCourses from "@/componants/FeaturedCourses";
import Footer from "@/componants/Footer";
import HeroSection from "@/componants/HeroSection";
import Instructors from "@/componants/Instructors";
import TestimonialCards from "@/componants/TestimonialCards";
import UpcomingWebinars from "@/componants/ui/UpcomingWebinars";
import WhyChooseUs from "@/componants/WhyChooseUs";


export default function Home() {
  return (
     <main>
      <HeroSection />
      <FeaturedCourses />
      <WhyChooseUs />
      <TestimonialCards />
      <UpcomingWebinars />
      <Instructors />
      <Footer />
     </main>
  );
}
