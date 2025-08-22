import { Card, CardContent } from "@/components/ui/card";
import { Code, Calculator, Beaker, BookOpen } from "lucide-react";

const FeaturedSubjects = () => {
  const subjects = [
    {
      name: "Programming",
      icon: Code,
      description: "Python, Java, C++, Web Development",
      gradient: "from-academic-purple to-academic-blue",
      students: "50K+ students"
    },
    {
      name: "Mathematics", 
      icon: Calculator,
      description: "Calculus, Algebra, Statistics, Geometry",
      gradient: "from-academic-blue to-academic-cyan",
      students: "75K+ students"
    },
    {
      name: "Science",
      icon: Beaker,
      description: "Chemistry, Physics, Biology, Lab Reports",
      gradient: "from-academic-pink to-academic-secondary",
      students: "60K+ students"
    },
    {
      name: "Business",
      icon: BookOpen,
      description: "Finance, Marketing, Economics, Management",
      gradient: "from-academic-cyan to-academic-purple",
      students: "45K+ students"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Featured Subjects
          </h2>
          <p className="text-xl text-muted-foreground">
            Get expert help in your most challenging subjects
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {subjects.map((subject, index) => {
            const Icon = subject.icon;
            return (
              <Card key={index} className="group cursor-pointer hover:shadow-hover-academic transition-smooth">
                <CardContent className="p-0 overflow-hidden">
                  <div className={`h-32 bg-gradient-to-br ${subject.gradient} flex items-center justify-center relative`}>
                    <Icon className="h-12 w-12 text-white drop-shadow-lg" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-smooth"></div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 text-foreground">
                      {subject.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-3">
                      {subject.description}
                    </p>
                    <div className="text-xs text-primary font-medium">
                      {subject.students}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSubjects;