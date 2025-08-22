import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { GraduationCap, DollarSign, Clock, Users, CheckCircle, Star, Upload } from "lucide-react";
import { toast } from "@/components/ui/use-toast";

const BecomeTutor = () => {
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    education: "",
    experience: "",
    hourlyRate: "",
    availability: "",
    bio: "",
    subjects: [] as string[],
  });

  const subjects = [
    "Mathematics", "Physics", "Chemistry", "Biology", "Computer Science",
    "English Literature", "History", "Psychology", "Economics", "Business",
    "Art", "Philosophy", "Statistics", "Engineering", "Medicine"
  ];

  const handleSubjectToggle = (subject: string) => {
    setSelectedSubjects(prev => 
      prev.includes(subject) 
        ? prev.filter(s => s !== subject)
        : [...prev, subject]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Application Submitted!",
      description: "We'll review your application and get back to you within 2-3 business days.",
    });
  };

  const benefits = [
    {
      icon: <DollarSign className="h-8 w-8 text-primary" />,
      title: "Earn $15-$50/hour",
      description: "Set your own rates and earn competitive pay"
    },
    {
      icon: <Clock className="h-8 w-8 text-primary" />,
      title: "Flexible Schedule",
      description: "Work when you want, how you want"
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Help Students Succeed",
      description: "Make a meaningful impact on education"
    },
    {
      icon: <GraduationCap className="h-8 w-8 text-primary" />,
      title: "Share Your Expertise",
      description: "Teach subjects you're passionate about"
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
              Become a Tutor & Earn While You Teach
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of tutors helping students succeed. Share your knowledge, set your schedule, and earn great money.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span>$15-$50/hour</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span>Flexible Schedule</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span>Weekly Payouts</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Tutor With Us?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center shadow-card-academic hover:shadow-hover-academic transition-smooth">
                <CardHeader>
                  <div className="mx-auto mb-4">{benefit.icon}</div>
                  <CardTitle className="text-lg">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Apply to Become a Tutor</h2>
              <p className="text-muted-foreground">Fill out the form below and we'll review your application</p>
            </div>

            <Card className="shadow-academic">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-primary" />
                  Tutor Application
                </CardTitle>
                <CardDescription>
                  Tell us about yourself and your expertise
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Personal Information</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => setFormData(prev => ({...prev, firstName: e.target.value}))}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => setFormData(prev => ({...prev, lastName: e.target.value}))}
                          required
                        />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData(prev => ({...prev, phone: e.target.value}))}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Education & Experience */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Education & Experience</h3>
                    <div className="space-y-2">
                      <Label htmlFor="education">Education Level *</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your education level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="bachelors">Bachelor's Degree</SelectItem>
                          <SelectItem value="masters">Master's Degree</SelectItem>
                          <SelectItem value="phd">PhD</SelectItem>
                          <SelectItem value="professional">Professional Degree</SelectItem>
                          <SelectItem value="highschool">High School Graduate</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="experience">Teaching Experience</Label>
                      <Textarea
                        id="experience"
                        placeholder="Describe your teaching or tutoring experience..."
                        value={formData.experience}
                        onChange={(e) => setFormData(prev => ({...prev, experience: e.target.value}))}
                        rows={4}
                      />
                    </div>
                  </div>

                  {/* Subjects */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Subjects You Can Teach *</h3>
                    <p className="text-sm text-muted-foreground">Select all subjects you're qualified to teach</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {subjects.map(subject => (
                        <div key={subject} className="flex items-center space-x-2">
                          <Checkbox
                            id={subject}
                            checked={selectedSubjects.includes(subject)}
                            onCheckedChange={() => handleSubjectToggle(subject)}
                          />
                          <Label htmlFor={subject} className="text-sm">{subject}</Label>
                        </div>
                      ))}
                    </div>
                    {selectedSubjects.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {selectedSubjects.map(subject => (
                          <Badge key={subject} variant="secondary">
                            {subject}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Pricing & Availability */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Pricing & Availability</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="hourlyRate">Desired Hourly Rate ($) *</Label>
                        <Input
                          id="hourlyRate"
                          type="number"
                          min="15"
                          max="100"
                          placeholder="25"
                          value={formData.hourlyRate}
                          onChange={(e) => setFormData(prev => ({...prev, hourlyRate: e.target.value}))}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="availability">Availability</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="When are you available?" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="weekdays">Weekdays</SelectItem>
                            <SelectItem value="weekends">Weekends</SelectItem>
                            <SelectItem value="evenings">Evenings</SelectItem>
                            <SelectItem value="flexible">Flexible</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Bio */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">About You</h3>
                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio *</Label>
                      <Textarea
                        id="bio"
                        placeholder="Tell students about yourself, your teaching style, and what makes you a great tutor..."
                        value={formData.bio}
                        onChange={(e) => setFormData(prev => ({...prev, bio: e.target.value}))}
                        rows={5}
                        required
                      />
                    </div>
                  </div>

                  {/* Documents Upload */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Documents (Optional)</h3>
                    <div className="border-2 border-dashed border-muted rounded-lg p-6 text-center">
                      <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <p className="text-muted-foreground mb-2">Upload your resume, transcripts, or certificates</p>
                      <Button variant="outline" type="button">
                        Choose Files
                      </Button>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-hero hover:shadow-academic transition-smooth"
                    size="lg"
                  >
                    Submit Application
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BecomeTutor;