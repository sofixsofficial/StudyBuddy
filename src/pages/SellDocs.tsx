import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Upload, DollarSign, FileText, CheckCircle, Star, TrendingUp } from "lucide-react";

const SellDocs = () => {
  const steps = [
    {
      step: 1,
      title: "Upload Your Documents",
      description: "Upload study guides, notes, assignments, and other academic materials",
      icon: <Upload className="h-8 w-8 text-primary" />
    },
    {
      step: 2,
      title: "Set Your Price",
      description: "Choose competitive pricing for your documents",
      icon: <DollarSign className="h-8 w-8 text-primary" />
    },
    {
      step: 3,
      title: "Get Approved",
      description: "Our team reviews your content for quality and originality",
      icon: <CheckCircle className="h-8 w-8 text-primary" />
    },
    {
      step: 4,
      title: "Start Earning",
      description: "Students purchase your documents and you earn money",
      icon: <TrendingUp className="h-8 w-8 text-primary" />
    }
  ];

  const documentTypes = [
    { type: "Study Guides", price: "$5-15", description: "Comprehensive study materials" },
    { type: "Class Notes", price: "$3-10", description: "Detailed lecture notes" },
    { type: "Past Exams", price: "$8-20", description: "Previous test questions and solutions" },
    { type: "Essays & Papers", price: "$10-25", description: "High-quality academic papers" },
    { type: "Lab Reports", price: "$5-15", description: "Complete lab experiments and results" },
    { type: "Presentations", price: "$5-12", description: "PowerPoint and presentation materials" }
  ];

  const earnings = [
    { seller: "Sarah M.", subject: "Biology", earnings: "$2,847", documents: 156 },
    { seller: "James L.", subject: "Computer Science", earnings: "$3,921", documents: 89 },
    { seller: "Maria G.", subject: "Psychology", earnings: "$1,634", documents: 203 }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Turn Your Study Materials Into Income
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Upload your notes, study guides, and academic documents to help other students while earning money
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm mb-8">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span>Earn $3-25 per document</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span>Keep 70% of sales</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span>Passive income</span>
              </div>
            </div>
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-academic">
              Start Selling Documents
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Start earning from your academic materials in just a few simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step) => (
              <Card key={step.step} className="text-center shadow-card-academic hover:shadow-hover-academic transition-smooth">
                <CardHeader>
                  <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    {step.icon}
                  </div>
                  <Badge variant="secondary" className="mx-auto mb-2 w-fit">
                    Step {step.step}
                  </Badge>
                  <CardTitle className="text-lg">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Document Types & Pricing */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What You Can Sell</h2>
            <p className="text-muted-foreground">Different types of documents and their earning potential</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {documentTypes.map((doc, index) => (
              <Card key={index} className="shadow-card-academic">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <FileText className="h-8 w-8 text-primary" />
                    <Badge variant="outline" className="text-primary">
                      {doc.price}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{doc.type}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{doc.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Top Earners */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Success Stories</h2>
            <p className="text-muted-foreground">See how much our top document sellers are earning</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {earnings.map((earner, index) => (
              <Card key={index} className="text-center shadow-card-academic">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-gradient-hero mx-auto mb-4 flex items-center justify-center">
                    <Star className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">{earner.seller}</CardTitle>
                  <CardDescription>{earner.subject}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="text-2xl font-bold text-primary">{earner.earnings}</div>
                  <p className="text-sm text-muted-foreground">
                    From {earner.documents} documents sold
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Earning?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of students already earning money from their study materials
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90">
              Upload Your First Document
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SellDocs;