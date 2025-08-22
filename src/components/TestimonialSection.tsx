import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star, Quote } from "lucide-react";

const TestimonialSection = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Biology Student",
      university: "Stanford University",
      rating: 5,
      text: "Academic Aid Zone saved my GPA! The tutors are incredibly knowledgeable and the 24/7 help is a lifesaver during finals.",
      initials: "SJ"
    },
    {
      name: "Michael Chen",
      role: "Computer Science Student",
      university: "MIT",
      rating: 5,
      text: "The quality of study materials and expert explanations helped me understand complex programming concepts. Highly recommend!",
      initials: "MC"
    },
    {
      name: "Emily Rodriguez",
      role: "Mathematics Student",
      university: "UCLA",
      rating: 5,
      text: "I went from struggling in calculus to getting an A+. The step-by-step solutions and personalized tutoring made all the difference.",
      initials: "ER"
    }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">What Students Are Saying</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            See how Academic Aid Zone is helping students achieve their academic goals
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="shadow-card-academic hover:shadow-hover-academic transition-smooth">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12 bg-gradient-hero">
                      <AvatarFallback className="text-white font-semibold">
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.university}</p>
                    </div>
                  </div>
                  <Quote className="h-8 w-8 text-primary/20" />
                </div>
                
                <div className="flex items-center gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
              </CardHeader>
              
              <CardContent>
                <p className="text-muted-foreground italic">"{testimonial.text}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;