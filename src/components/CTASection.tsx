import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { BookOpen, Users, DollarSign, GraduationCap } from "lucide-react";

const CTASection = () => {
  const ctaOptions = [
    {
      icon: <BookOpen className="h-8 w-8 text-primary" />,
      title: "Get Help with Questions",
      description: "Post your academic questions and get expert answers within hours",
      buttonText: "Post a Question",
      buttonLink: "/dashboard",
      primary: true
    },
    {
      icon: <GraduationCap className="h-8 w-8 text-primary" />,
      title: "Become a Tutor",
      description: "Share your knowledge and earn money helping other students",
      buttonText: "Apply Now",
      buttonLink: "/become-tutor",
      primary: false
    },
    {
      icon: <DollarSign className="h-8 w-8 text-primary" />,
      title: "Sell Study Materials",
      description: "Upload your notes and study guides to earn passive income",
      buttonText: "Start Selling",
      buttonLink: "/sell-docs",
      primary: false
    }
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Excel in Your Studies?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choose how you want to get started with Academic Aid Zone
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {ctaOptions.map((option, index) => (
            <Card key={index} className={`text-center shadow-card-academic hover:shadow-hover-academic transition-smooth ${option.primary ? 'ring-2 ring-primary' : ''}`}>
              <CardContent className="p-8">
                <div className="mb-6 flex justify-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    {option.icon}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-3">{option.title}</h3>
                <p className="text-muted-foreground mb-6">{option.description}</p>
                
                <Link to={option.buttonLink}>
                  <Button 
                    className={option.primary ? "bg-gradient-hero hover:shadow-academic w-full" : "w-full"}
                    variant={option.primary ? "default" : "outline"}
                  >
                    {option.buttonText}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional CTA for Educators */}
        <div className="mt-16 text-center">
          <Card className="max-w-4xl mx-auto bg-gradient-hero text-white shadow-academic">
            <CardContent className="p-12">
              <Users className="h-16 w-16 mx-auto mb-6 opacity-80" />
              <h3 className="text-2xl font-bold mb-4">Are You an Educator?</h3>
              <p className="text-xl mb-6 opacity-90">
                Discover our comprehensive tools for teachers and institutions
              </p>
              <Link to="/educators">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                  Explore Educator Tools
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default CTASection;