import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Users, BarChart3, Shield, BookOpen, Award, CheckCircle, Target } from "lucide-react";

const Educators = () => {
  const features = [
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Student Management",
      description: "Track student progress, assignments, and engagement across all your classes"
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-primary" />,
      title: "Analytics Dashboard",
      description: "Detailed insights into student performance and learning patterns"
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Plagiarism Detection",
      description: "Advanced plagiarism checking to ensure academic integrity"
    },
    {
      icon: <BookOpen className="h-8 w-8 text-primary" />,
      title: "Resource Library",
      description: "Access to millions of educational resources and study materials"
    },
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: "Grade Management",
      description: "Streamlined grading system with automated scoring options"
    },
    {
      icon: <Target className="h-8 w-8 text-primary" />,
      title: "Learning Objectives",
      description: "Set and track learning objectives aligned with curriculum standards"
    }
  ];

  const benefits = [
    "Save 5+ hours per week on administrative tasks",
    "Improve student engagement by 40%",
    "Reduce grading time by 60%",
    "Access to 40M+ verified study resources",
    "Real-time student progress tracking",
    "Automated plagiarism detection",
    "Mobile-friendly interface",
    "24/7 technical support"
  ];

  const testimonials = [
    {
      name: "Dr. Emily Chen",
      role: "Professor of Biology, Stanford University",
      quote: "Academic Aid Zone has revolutionized how I manage my courses. The analytics help me identify struggling students early.",
      rating: 5
    },
    {
      name: "Prof. Michael Rodriguez",
      role: "Mathematics Department, MIT",
      quote: "The plagiarism detection and resource library are game-changers. My students are more engaged than ever.",
      rating: 5
    },
    {
      name: "Sarah Williams",
      role: "High School Chemistry Teacher",
      quote: "I've saved countless hours on grading and can now focus more on actual teaching. Highly recommend!",
      rating: 5
    }
  ];

  const pricingPlans = [
    {
      name: "Educator Basic",
      price: "Free",
      description: "Perfect for individual educators getting started",
      features: [
        "Up to 50 students",
        "Basic analytics",
        "Grade management",
        "Mobile app access"
      ],
      popular: false
    },
    {
      name: "Educator Pro",
      price: "$29/month",
      description: "Advanced features for experienced educators",
      features: [
        "Unlimited students",
        "Advanced analytics",
        "Plagiarism detection",
        "Resource library access",
        "Priority support"
      ],
      popular: true
    },
    {
      name: "Institution",
      price: "Custom",
      description: "Scalable solution for schools and universities",
      features: [
        "Multi-educator management",
        "Custom integrations",
        "Advanced security",
        "Dedicated support",
        "Training included"
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Empower Your Teaching with Smart Tools
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Join 50,000+ educators using Academic Aid Zone to enhance student learning and streamline classroom management
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm mb-8">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span>Save 5+ hours/week</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span>40M+ study resources</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span>Free to get started</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                Start Free Trial
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Powerful Features for Modern Educators</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to create engaging learning experiences and manage your classroom efficiently
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="shadow-card-academic hover:shadow-hover-academic transition-smooth">
                <CardHeader>
                  <div className="mb-4">{feature.icon}</div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Why Educators Choose Us</h2>
              <p className="text-muted-foreground">
                Join the thousands of educators already transforming their teaching experience
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                {benefits.slice(0, 4).map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                {benefits.slice(4).map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Loved by Educators Worldwide</h2>
            <p className="text-muted-foreground">See what educators are saying about our platform</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="shadow-card-academic">
                <CardHeader>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <CheckCircle key={i} className="h-4 w-4 text-primary" />
                    ))}
                  </div>
                  <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                  <CardDescription>{testimonial.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Choose Your Plan</h2>
            <p className="text-muted-foreground">Flexible pricing options to fit your needs</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <Card key={index} className={`shadow-card-academic ${plan.popular ? 'ring-2 ring-primary' : ''}`}>
                <CardHeader className="text-center">
                  {plan.popular && (
                    <Badge className="mx-auto mb-2 bg-primary">Most Popular</Badge>
                  )}
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <div className="text-3xl font-bold text-primary">{plan.price}</div>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full mt-6 ${plan.popular ? 'bg-primary' : 'bg-secondary'}`}
                    variant={plan.popular ? 'default' : 'secondary'}
                  >
                    {plan.price === 'Free' ? 'Get Started' : plan.price === 'Custom' ? 'Contact Sales' : 'Start Free Trial'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <GraduationCap className="h-16 w-16 mx-auto mb-6 opacity-80" />
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Teaching?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of educators who have already revolutionized their teaching with our platform
          </p>
          <Button size="lg" className="bg-white text-primary hover:bg-white/90">
            Start Your Free Trial Today
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Educators;