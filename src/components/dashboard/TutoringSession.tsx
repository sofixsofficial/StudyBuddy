import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, Video, MessageSquare, Plus, Star, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface TutoringSessionProps {
  sessions?: Array<{
    id: number;
    studentName: string;
    subject: string;
    date: string;
    time: string;
    duration: string;
    status: "upcoming" | "completed" | "cancelled";
    type: "video" | "in-person";
    price: number;
  }>;
}

const TutoringSession = ({ sessions = [] }: TutoringSessionProps) => {
  const [open, setOpen] = useState(false);
  const [newSession, setNewSession] = useState({
    subject: "",
    date: "",
    time: "",
    duration: "60",
    type: "video",
    price: ""
  });
  const { toast } = useToast();

  const mockSessions = sessions.length > 0 ? sessions : [
    {
      id: 1,
      studentName: "Emily Johnson",
      subject: "Calculus",
      date: "2024-01-25",
      time: "14:00",
      duration: "60 minutes",
      status: "upcoming" as const,
      type: "video" as const,
      price: 45
    },
    {
      id: 2,
      studentName: "Michael Chen",
      subject: "Physics",
      date: "2024-01-23",
      time: "16:30",
      duration: "90 minutes",
      status: "completed" as const,
      type: "video" as const,
      price: 60
    },
    {
      id: 3,
      studentName: "Sarah Martinez",
      subject: "Chemistry",
      date: "2024-01-26",
      time: "10:00",
      duration: "45 minutes",
      status: "upcoming" as const,
      type: "in-person" as const,
      price: 50
    }
  ];

  const handleScheduleSession = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newSession.subject || !newSession.date || !newSession.time) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Session Scheduled!",
      description: "Your tutoring session has been scheduled successfully.",
    });
    
    setOpen(false);
    setNewSession({
      subject: "",
      date: "",
      time: "",
      duration: "60",
      type: "video",
      price: ""
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'bg-academic-blue/10 text-academic-blue';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    return type === 'video' ? <Video className="h-4 w-4" /> : <User className="h-4 w-4" />;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Tutoring Sessions</h2>
          <p className="text-muted-foreground">Manage your tutoring appointments and student interactions</p>
        </div>
        
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-hero text-white">
              <Plus className="h-4 w-4 mr-2" />
              Schedule New Session
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Schedule Tutoring Session</DialogTitle>
            </DialogHeader>
            
            <form onSubmit={handleScheduleSession} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="subject">Subject *</Label>
                <Input
                  id="subject"
                  placeholder="e.g., Calculus, Physics"
                  value={newSession.subject}
                  onChange={(e) => setNewSession(prev => ({ ...prev, subject: e.target.value }))}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Date *</Label>
                  <Input
                    id="date"
                    type="date"
                    value={newSession.date}
                    onChange={(e) => setNewSession(prev => ({ ...prev, date: e.target.value }))}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="time">Time *</Label>
                  <Input
                    id="time"
                    type="time"
                    value={newSession.time}
                    onChange={(e) => setNewSession(prev => ({ ...prev, time: e.target.value }))}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Duration</Label>
                <Select value={newSession.duration} onValueChange={(value) => setNewSession(prev => ({ ...prev, duration: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="30">30 minutes</SelectItem>
                    <SelectItem value="45">45 minutes</SelectItem>
                    <SelectItem value="60">60 minutes</SelectItem>
                    <SelectItem value="90">90 minutes</SelectItem>
                    <SelectItem value="120">120 minutes</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">Session Type</Label>
                <Select value={newSession.type} onValueChange={(value: "video" | "in-person") => setNewSession(prev => ({ ...prev, type: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="video">Video Call</SelectItem>
                    <SelectItem value="in-person">In Person</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="price">Hourly Rate ($)</Label>
                <Input
                  id="price"
                  type="number"
                  placeholder="45"
                  value={newSession.price}
                  onChange={(e) => setNewSession(prev => ({ ...prev, price: e.target.value }))}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="submit" className="flex-1 bg-gradient-hero text-white">
                  Schedule Session
                </Button>
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-4">
        {mockSessions.map((session) => (
          <Card key={session.id} className="shadow-card-academic hover:shadow-hover-academic transition-smooth">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src="/placeholder.svg" />
                    <AvatarFallback>{session.studentName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">{session.studentName}</h3>
                    
                    <div className="flex flex-wrap gap-2 mb-3">
                      <Badge variant="secondary" className="bg-academic-blue/10 text-academic-blue">
                        {session.subject}
                      </Badge>
                      <Badge className={getStatusColor(session.status)}>
                        {session.status}
                      </Badge>
                      <Badge variant="outline" className="flex items-center gap-1">
                        {getTypeIcon(session.type)}
                        {session.type === 'video' ? 'Video Call' : 'In Person'}
                      </Badge>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(session.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{session.time} ({session.duration})</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4" />
                        <span>${session.price}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2 flex-shrink-0">
                  {session.status === 'upcoming' && (
                    <>
                      <Button size="sm" className="bg-academic-blue hover:bg-academic-blue/90 text-white">
                        <Video className="h-4 w-4 mr-2" />
                        Join Session
                      </Button>
                      <Button size="sm" variant="outline">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Message
                      </Button>
                    </>
                  )}
                  {session.status === 'completed' && (
                    <Button size="sm" variant="outline">
                      View Summary
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TutoringSession;