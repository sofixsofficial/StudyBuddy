import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Clock, DollarSign, Users, Eye, Edit, MessageSquare } from "lucide-react";

interface Bid {
  id: number;
  tutorName: string;
  tutorRating: number;
  tutorAvatar: string;
  amount: number;
  message: string;
  deliveryTime: string;
}

interface Question {
  id: number;
  title: string;
  subject: string;
  description: string;
  price: string;
  deadline: string;
  bids: number;
  status: "open" | "in-progress" | "completed" | "closed";
  postedTime: string;
  bidsList?: Bid[];
}

interface QuestionCardProps {
  question: Question;
  onUpdate?: (questionId: number) => void;
}

const QuestionCard = ({ question, onUpdate }: QuestionCardProps) => {
  const [selectedTab, setSelectedTab] = useState("details");

  const mockBids: Bid[] = [
    {
      id: 1,
      tutorName: "Dr. Sarah Johnson",
      tutorRating: 4.9,
      tutorAvatar: "/placeholder.svg",
      amount: 35,
      message: "I have extensive experience in calculus and can help you understand derivatives step by step.",
      deliveryTime: "2 hours"
    },
    {
      id: 2,
      tutorName: "Prof. Michael Chen",
      tutorRating: 4.8,
      tutorAvatar: "/placeholder.svg",
      amount: 28,
      message: "Mathematics PhD with 5+ years tutoring experience. Let me help you master this topic!",
      deliveryTime: "1 hour"
    },
    {
      id: 3,
      tutorName: "Alex Rodriguez",
      tutorRating: 4.7,
      tutorAvatar: "/placeholder.svg",
      amount: 32,
      message: "I specialize in calculus tutoring and have helped 200+ students improve their grades.",
      deliveryTime: "90 minutes"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-academic-blue/10 text-academic-blue';
      case 'in-progress': return 'bg-amber-100 text-amber-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'closed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'open': return <Clock className="h-3 w-3" />;
      case 'in-progress': return <MessageSquare className="h-3 w-3" />;
      case 'completed': return <div className="h-3 w-3 bg-green-500 rounded-full" />;
      default: return <Clock className="h-3 w-3" />;
    }
  };

  return (
    <Card className="border shadow-card-academic hover:shadow-hover-academic transition-smooth">
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-3 text-foreground">{question.title}</h3>
            
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge variant="secondary" className="bg-academic-blue/10 text-academic-blue border-academic-blue/20">
                {question.subject}
              </Badge>
              <Badge variant="outline" className={`${getStatusColor(question.status)} border-0`}>
                <div className="flex items-center gap-1">
                  {getStatusIcon(question.status)}
                  <span className="capitalize">{question.status}</span>
                </div>
              </Badge>
            </div>
            
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-1">
                <DollarSign className="h-4 w-4" />
                <span>Budget: {question.price}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>Due: {question.deadline}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>{question.bids} bids</span>
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
              {question.description}
            </p>
            
            <div className="text-xs text-muted-foreground">
              Posted {question.postedTime}
            </div>
          </div>
          
          <div className="flex gap-2 flex-shrink-0">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  View
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>{question.title}</DialogTitle>
                </DialogHeader>
                
                <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="details">Question Details</TabsTrigger>
                    <TabsTrigger value="bids">Bids ({mockBids.length})</TabsTrigger>
                    <TabsTrigger value="messages">Messages</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="details" className="space-y-4">
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-2">Subject</h4>
                        <Badge variant="secondary">{question.subject}</Badge>
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-2">Description</h4>
                        <p className="text-sm text-muted-foreground bg-muted/50 p-4 rounded-lg">
                          {question.description}
                        </p>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-medium mb-2">Budget</h4>
                          <p className="text-sm">{question.price}</p>
                        </div>
                        <div>
                          <h4 className="font-medium mb-2">Deadline</h4>
                          <p className="text-sm">{question.deadline}</p>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="bids" className="space-y-4">
                    {mockBids.map((bid) => (
                      <Card key={bid.id} className="p-4">
                        <div className="flex items-start gap-4">
                          <Avatar>
                            <AvatarImage src={bid.tutorAvatar} />
                            <AvatarFallback>{bid.tutorName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h5 className="font-medium">{bid.tutorName}</h5>
                              <div className="text-right">
                                <div className="font-semibold text-academic-blue">${bid.amount}</div>
                                <div className="text-sm text-muted-foreground">{bid.deliveryTime}</div>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-1 mb-2">
                              <div className="flex">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <div
                                    key={i}
                                    className={`w-3 h-3 ${
                                      i < Math.floor(bid.tutorRating) 
                                        ? 'text-yellow-400' 
                                        : 'text-gray-300'
                                    }`}
                                  >
                                    ★
                                  </div>
                                ))}
                              </div>
                              <span className="text-sm text-muted-foreground">({bid.tutorRating})</span>
                            </div>
                            
                            <p className="text-sm text-muted-foreground mb-3">{bid.message}</p>
                            
                            <div className="flex gap-2">
                              <Button size="sm" className="bg-academic-blue hover:bg-academic-blue/90 text-white">
                                Accept Bid
                              </Button>
                              <Button size="sm" variant="outline">
                                Message Tutor
                              </Button>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </TabsContent>
                  
                  <TabsContent value="messages">
                    <div className="text-center py-8 text-muted-foreground">
                      <MessageSquare className="mx-auto h-12 w-12 mb-4 opacity-50" />
                      <p>No messages yet. Accept a bid to start communicating with your tutor.</p>
                    </div>
                  </TabsContent>
                </Tabs>
              </DialogContent>
            </Dialog>
            
            <Button variant="outline" size="sm" className="flex items-center gap-1">
              <Edit className="h-4 w-4" />
              Edit
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default QuestionCard;