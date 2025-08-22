import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Filter, BookOpen, Users, Star, Clock } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Subjects = () => {
  const { subject } = useParams();
  const [searchTerm, setSearchTerm] = useState("");

  const subjectData = {
    mathematics: {
      title: "Mathematics",
      description: "Get help with algebra, calculus, geometry, statistics, and more",
      color: "academic-cyan",
      questions: [
        {
          id: 1,
          title: "Solve this calculus limit problem",
          description: "Need help finding the limit of (x²-4)/(x-2) as x approaches 2",
          price: "$25",
          deadline: "2 hours",
          bids: 8,
          rating: 4.8,
          tutor: "Dr. Smith"
        },
        {
          id: 2,
          title: "Linear algebra matrix operations",
          description: "Help with eigenvalues and eigenvectors calculation",
          price: "$35",
          deadline: "1 day",
          bids: 12,
          rating: 4.9,
          tutor: "Prof. Johnson"
        }
      ],
      tutors: [
        {
          id: 1,
          name: "Dr. Sarah Smith",
          rating: 4.9,
          reviews: 156,
          hourlyRate: "$45",
          specialties: ["Calculus", "Linear Algebra", "Statistics"]
        },
        {
          id: 2,
          name: "Prof. Mike Johnson",
          rating: 4.8,
          reviews: 203,
          hourlyRate: "$40",
          specialties: ["Geometry", "Trigonometry", "Discrete Math"]
        }
      ]
    },
    programming: {
      title: "Programming",
      description: "Code help for Python, Java, JavaScript, C++, and more",
      color: "academic-purple",
      questions: [
        {
          id: 1,
          title: "Python data structures assignment",
          description: "Need help implementing a binary search tree in Python",
          price: "$50",
          deadline: "3 days",
          bids: 15,
          rating: 4.7,
          tutor: "CodeMaster99"
        }
      ],
      tutors: [
        {
          id: 1,
          name: "Alex Chen",
          rating: 4.9,
          reviews: 245,
          hourlyRate: "$55",
          specialties: ["Python", "JavaScript", "React"]
        }
      ]
    }
  };

  const currentSubject = subjectData[subject as keyof typeof subjectData] || subjectData.mathematics;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Subject Header */}
        <div className="mb-8">
          <h1 className={`text-4xl font-bold text-${currentSubject.color} mb-4`}>
            {currentSubject.title}
          </h1>
          <p className="text-xl text-muted-foreground mb-6">
            {currentSubject.description}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder={`Search ${currentSubject.title.toLowerCase()} questions...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button className="bg-gradient-hero text-white">
              Post a Question
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-card border-0 shadow-card-academic">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <BookOpen className={`h-8 w-8 text-${currentSubject.color}`} />
                <div>
                  <div className="text-2xl font-bold">1,247</div>
                  <div className="text-sm text-muted-foreground">Active Questions</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-0 shadow-card-academic">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <Users className={`h-8 w-8 text-${currentSubject.color}`} />
                <div>
                  <div className="text-2xl font-bold">89</div>
                  <div className="text-sm text-muted-foreground">Expert Tutors</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-0 shadow-card-academic">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <Star className={`h-8 w-8 text-${currentSubject.color}`} />
                <div>
                  <div className="text-2xl font-bold">4.8</div>
                  <div className="text-sm text-muted-foreground">Average Rating</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Questions */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Recent Questions</h2>
            <div className="space-y-6">
              {currentSubject.questions.map((question) => (
                <Card key={question.id} className="border shadow-card-academic hover:shadow-hover-academic transition-smooth">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <Link to={`/question/${question.id}`} className="hover:text-primary">
                          <h3 className="font-semibold text-lg mb-2">{question.title}</h3>
                        </Link>
                        <p className="text-muted-foreground mb-3">{question.description}</p>
                        
                        <div className="flex flex-wrap gap-2 mb-4">
                          <Badge className={`bg-${currentSubject.color}/10 text-${currentSubject.color}`}>
                            {currentSubject.title}
                          </Badge>
                          <Badge variant="secondary">
                            {question.bids} bids
                          </Badge>
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="font-medium text-academic-blue">{question.price}</span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {question.deadline}
                          </span>
                          <span className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            {question.rating}
                          </span>
                        </div>
                      </div>
                      
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Top Tutors Sidebar */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Top Tutors</h2>
            <div className="space-y-4">
              {currentSubject.tutors.map((tutor) => (
                <Card key={tutor.id} className="border shadow-card-academic">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-hero rounded-full flex items-center justify-center text-white font-bold">
                        {tutor.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-semibold">{tutor.name}</h4>
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span>{tutor.rating}</span>
                          <span className="text-muted-foreground">({tutor.reviews})</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-sm text-muted-foreground mb-3">
                      <span className="font-medium text-academic-blue">{tutor.hourlyRate}/hour</span>
                    </div>
                    
                    <div className="flex flex-wrap gap-1 mb-3">
                      {tutor.specialties.map((specialty, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                    
                    <Button size="sm" className="w-full bg-gradient-hero text-white">
                      Contact Tutor
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Subjects;