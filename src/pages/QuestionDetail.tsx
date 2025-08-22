import { useState } from "react";
import { useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Clock, DollarSign, MessageCircle, Star, User, Calendar } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const QuestionDetail = () => {
  const { id } = useParams();
  const [bidAmount, setBidAmount] = useState("");
  const [bidMessage, setBidMessage] = useState("");

  const question = {
    id: 1,
    title: "Help with calculus derivatives problem",
    description: "I need help solving this calculus problem involving derivatives and limits. The problem is: Find the derivative of f(x) = (x² + 3x - 1)/(2x + 5) and then evaluate the limit as x approaches infinity.",
    subject: "Mathematics",
    price: "$25",
    deadline: "2 hours",
    postedDate: "2 hours ago",
    student: {
      name: "John Doe",
      rating: 4.6,
      questionsAsked: 23
    },
    files: [
      { name: "problem-sheet.pdf", size: "2.4 MB" },
      { name: "requirements.docx", size: "1.1 MB" }
    ],
    bids: [
      {
        id: 1,
        tutor: {
          name: "Dr. Sarah Smith",
          rating: 4.9,
          completedQuestions: 156,
          responseTime: "< 1 hour"
        },
        amount: "$20",
        message: "I can help you with this calculus problem. I have extensive experience in derivatives and limits. I'll provide step-by-step solutions with detailed explanations.",
        timeAgo: "30 minutes ago"
      },
      {
        id: 2,
        tutor: {
          name: "Prof. Mike Johnson",
          rating: 4.8,
          completedQuestions: 203,
          responseTime: "< 2 hours"
        },
        amount: "$25",
        message: "This is exactly my area of expertise. I can solve this problem and provide additional practice problems to help you understand the concept better.",
        timeAgo: "45 minutes ago"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Question Details */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border shadow-card-academic">
              <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-2xl mb-3">{question.title}</CardTitle>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge className="bg-academic-purple/10 text-academic-purple">
                        {question.subject}
                      </Badge>
                      <Badge variant="secondary">
                        Question #{question.id}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-academic-blue mb-1">{question.price}</div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="h-4 w-4 mr-1" />
                      {question.deadline}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="prose max-w-none mb-6">
                  <p className="text-foreground leading-relaxed">{question.description}</p>
                </div>

                {/* Student Info */}
                <div className="flex items-center gap-3 mb-6 p-4 bg-gradient-card rounded-lg">
                  <Avatar>
                    <AvatarFallback>{question.student.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold">{question.student.name}</h4>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        {question.student.rating}
                      </span>
                      <span>{question.student.questionsAsked} questions asked</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {question.postedDate}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Attached Files */}
                {question.files.length > 0 && (
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3">Attached Files</h4>
                    <div className="space-y-2">
                      {question.files.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <span className="font-medium">{file.name}</span>
                          <span className="text-sm text-muted-foreground">{file.size}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Bids Section */}
            <Card className="border shadow-card-academic">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Bids ({question.bids.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {question.bids.map((bid) => (
                    <div key={bid.id} className="border rounded-lg p-4 hover:bg-gradient-card transition-smooth">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback>{bid.tutor.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-semibold">{bid.tutor.name}</h4>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                {bid.tutor.rating}
                              </span>
                              <span>{bid.tutor.completedQuestions} completed</span>
                              <span>Response: {bid.tutor.responseTime}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-academic-blue">{bid.amount}</div>
                          <div className="text-xs text-muted-foreground">{bid.timeAgo}</div>
                        </div>
                      </div>
                      
                      <p className="text-muted-foreground mb-3">{bid.message}</p>
                      
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-gradient-hero text-white">
                          Accept Bid
                        </Button>
                        <Button variant="outline" size="sm">
                          Message Tutor
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Bid Form */}
          <div className="space-y-6">
            <Card className="border shadow-card-academic sticky top-8">
              <CardHeader>
                <CardTitle>Place Your Bid</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Your Bid Amount</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="number"
                      placeholder="0.00"
                      value={bidAmount}
                      onChange={(e) => setBidAmount(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Message to Student</label>
                  <Textarea
                    placeholder="Explain how you can help with this question..."
                    value={bidMessage}
                    onChange={(e) => setBidMessage(e.target.value)}
                    rows={4}
                  />
                </div>

                <Button className="w-full bg-gradient-hero text-white">
                  Submit Bid
                </Button>

                <div className="text-xs text-muted-foreground text-center">
                  By submitting a bid, you agree to our terms of service
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="border shadow-card-academic">
              <CardHeader>
                <CardTitle className="text-lg">Question Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Budget:</span>
                  <span className="font-semibold">{question.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Deadline:</span>
                  <span className="font-semibold">{question.deadline}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Bids:</span>
                  <span className="font-semibold">{question.bids.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Posted:</span>
                  <span className="font-semibold">{question.postedDate}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default QuestionDetail;