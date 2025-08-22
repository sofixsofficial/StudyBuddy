import Header from "@/components/Header";
import SubjectCategories from "@/components/SubjectCategories";
import HeroSection from "@/components/HeroSection";
import TrustedBy from "@/components/TrustedBy";
import HowItWorks from "@/components/HowItWorks";
import FeaturedSubjects from "@/components/FeaturedSubjects";
import TestimonialSection from "@/components/TestimonialSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <SubjectCategories />
      <HeroSection />
      <TrustedBy />
      <HowItWorks />
      <FeaturedSubjects />
      <TestimonialSection />
      
      {/* Statistics Section */}
      <section className="py-16 bg-gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Trusted by Students Worldwide</h2>
            <p className="text-xl opacity-90">Join millions of students getting the help they need</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">2M+</div>
              <div className="text-lg opacity-80">Students Helped</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">40M+</div>
              <div className="text-lg opacity-80">Study Resources</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50K+</div>
              <div className="text-lg opacity-80">Expert Tutors</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4.9/5</div>
              <div className="text-lg opacity-80">Student Rating</div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
