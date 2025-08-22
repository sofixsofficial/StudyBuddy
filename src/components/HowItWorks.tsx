import { MessageSquarePlus, Users, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const HowItWorks = () => {
  const steps = [
    {
      icon: MessageSquarePlus,
      title: "Post a Question",
      description: "Provide details on what you need help with along with a budget and time limit. Questions are posted anonymously and can be made 100% private.",
      color: "text-academic-blue"
    },
    {
      icon: Users,
      title: "Match with a Tutor",
      description: "Academic Aid Zone matches you to the best tutor to help you with your question. Our tutors are highly qualified and vetted.",
      color: "text-academic-purple"
    },
    {
      icon: CheckCircle,
      title: "Get Quality Help",
      description: "Your matched tutor provides personalized help according to your question details. Payment is made only after you have completed your 1-on-1 session and are satisfied.",
      color: "text-academic-pink"
    }
  ];

  return (
    <section className="py-20 bg-gradient-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            How Q&A Tutoring Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get expert academic help in three simple steps
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card key={index} className="text-center shadow-card-academic hover:shadow-hover-academic transition-smooth">
                <CardContent className="p-8">
                  <div className="mb-6">
                    <div className="w-20 h-20 mx-auto bg-gradient-feature rounded-full flex items-center justify-center shadow-academic">
                      <Icon className={`h-10 w-10 text-white`} />
                    </div>
                  </div>
                  <h3 className="text-2xl font-semibold mb-4 text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;