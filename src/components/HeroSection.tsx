import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import heroImage from "@/assets/hero-students.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[600px] flex items-center bg-gradient-hero overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-20">
        <img 
          src={heroImage} 
          alt="Students studying" 
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className="mb-6">
            <div className="text-6xl mb-4">🤖✨</div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Meet Your AI Study Buddy
            </h1>
          </div>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Instant homework help, personalized tutoring, and smart study guides powered by AI.
          </p>
          
          <Button 
            size="lg" 
            className="bg-white text-primary hover:bg-white/90 shadow-hover-academic transition-smooth text-lg px-8 py-6 mb-8"
          >
            POST A QUESTION
          </Button>
          
          <p className="text-lg mb-8 opacity-80">
            Or get access to over 40 millions of study documents from the Notebank.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                placeholder="Search study resources"
                className="pl-12 py-4 text-lg bg-white/95 backdrop-blur-sm border-0 shadow-card-academic"
              />
              <Button 
                className="absolute right-2 top-2 bg-gradient-feature text-white"
              >
                Search
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-academic-secondary/90"></div>
    </section>
  );
};

export default HeroSection;