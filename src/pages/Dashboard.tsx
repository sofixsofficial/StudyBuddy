import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Search, BookOpen, Clock, DollarSign, Star, Filter } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PostQuestionForm from "@/components/dashboard/PostQuestionForm";
import QuestionCard from "@/components/dashboard/QuestionCard";
import TutoringSession from "@/components/dashboard/TutoringSession";
import DocumentManager from "@/components/dashboard/DocumentManager";
import EarningsOverview from "@/components/dashboard/EarningsOverview";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("questions");

  const recentQuestions = [
    {
      id: 1,
      title: "Help with calculus derivatives problem",
      subject: "Mathematics",
      description: "I need help understanding the chain rule and how to apply it to complex functions. Specifically, I'm struggling with problems involving trigonometric functions and exponentials.",
      price: "$25",
      deadline: "2 hours",
      bids: 8,
      status: "open" as const,
      postedTime: "2 hours ago"
    },
    {
      id: 2,
      title: "Essay on Renaissance art analysis",
      subject: "Art History",
      description: "Need assistance with analyzing Renaissance art techniques and their cultural significance. The essay should be 2000 words focusing on Leonardo da Vinci and Michelangelo.",
      price: "$45",
      deadline: "1 day",
      bids: 12,
      status: "in-progress" as const,
      postedTime: "1 day ago"
    },
    {
      id: 3,
      title: "Python programming assignment help",
      subject: "Programming",
      description: "Working on a data structure assignment involving binary trees and graph algorithms. Need help with implementation and optimization.",
      price: "$60",
      deadline: "3 days",
      bids: 15,
      status: "completed" as const,
      postedTime: "3 days ago"
    },
    {
      id: 4,
      title: "Organic chemistry reaction mechanisms",
      subject: "Chemistry",
      description: "Understanding reaction mechanisms for organic synthesis. Focus on nucleophilic substitution and elimination reactions.",
      price: "$35",
      deadline: "6 hours",
      bids: 6,
      status: "open" as const,
      postedTime: "4 hours ago"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Dashboard Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Manage your questions, tutoring, documents, and track your academic progress</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-card border-0 shadow-card-academic">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Questions</CardTitle>
              <BookOpen className="h-4 w-4 text-academic-blue" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-academic-blue">12</div>
              <p className="text-xs text-muted-foreground">+2 from last week</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-0 shadow-card-academic">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
              <DollarSign className="h-4 w-4 text-academic-blue" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-academic-blue">$2,847</div>
              <p className="text-xs text-muted-foreground">+15% from last month</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-0 shadow-card-academic">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Hours Tutored</CardTitle>
              <Clock className="h-4 w-4 text-academic-blue" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-academic-blue">84</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-0 shadow-card-academic">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rating</CardTitle>
              <Star className="h-4 w-4 text-academic-blue" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-academic-blue">4.9</div>
              <p className="text-xs text-muted-foreground">From 127 reviews</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="questions">My Questions</TabsTrigger>
            <TabsTrigger value="tutoring">Tutoring</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="earnings">Earnings</TabsTrigger>
          </TabsList>

          <TabsContent value="questions" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input placeholder="Search your questions..." className="pl-10" />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <PostQuestionForm />
              </div>
            </div>

            <div className="space-y-4">
              {recentQuestions.map((question) => (
                <QuestionCard key={question.id} question={question} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="tutoring">
            <TutoringSession />
          </TabsContent>

          <TabsContent value="documents">
            <DocumentManager />
          </TabsContent>

          <TabsContent value="earnings">
            <EarningsOverview />
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;