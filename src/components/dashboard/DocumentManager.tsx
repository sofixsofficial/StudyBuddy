import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, FileText, Download, Eye, DollarSign, Star, Plus, Search, Filter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Document {
  id: number;
  title: string;
  subject: string;
  description: string;
  price: number;
  downloads: number;
  rating: number;
  uploadDate: string;
  fileSize: string;
  fileType: string;
  earnings: number;
}

const DocumentManager = () => {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [newDocument, setNewDocument] = useState({
    title: "",
    subject: "",
    description: "",
    price: "",
    file: null as File | null
  });
  const { toast } = useToast();

  const mockDocuments: Document[] = [
    {
      id: 1,
      title: "Advanced Calculus Study Guide",
      subject: "Mathematics",
      description: "Comprehensive study guide covering limits, derivatives, and integrals with examples.",
      price: 15.99,
      downloads: 234,
      rating: 4.8,
      uploadDate: "2024-01-15",
      fileSize: "2.3 MB",
      fileType: "PDF",
      earnings: 3743.66
    },
    {
      id: 2,
      title: "Organic Chemistry Lab Manual",
      subject: "Chemistry",
      description: "Complete lab manual with procedures, safety guidelines, and expected results.",
      price: 24.99,
      downloads: 156,
      rating: 4.9,
      uploadDate: "2024-01-10",
      fileSize: "5.1 MB",
      fileType: "PDF",
      earnings: 3898.44
    },
    {
      id: 3,
      title: "Physics Problem Solutions",
      subject: "Physics",
      description: "Step-by-step solutions to common physics problems in mechanics and thermodynamics.",
      price: 12.99,
      downloads: 89,
      rating: 4.6,
      uploadDate: "2024-01-08",
      fileSize: "1.8 MB",
      fileType: "PDF",
      earnings: 1156.11
    }
  ];

  const subjects = [
    "Mathematics", "Physics", "Chemistry", "Biology", "Computer Science",
    "Economics", "Business", "Psychology", "History", "Literature"
  ];

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newDocument.title || !newDocument.subject || !newDocument.file) {
      toast({
        title: "Error",
        description: "Please fill in all required fields and select a file",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Document Uploaded!",
      description: "Your study document has been uploaded and is now available for purchase.",
    });
    
    setOpen(false);
    setNewDocument({
      title: "",
      subject: "",
      description: "",
      price: "",
      file: null
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setNewDocument(prev => ({ ...prev, file: e.target.files![0] }));
    }
  };

  const filteredDocuments = mockDocuments.filter(doc =>
    doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalEarnings = mockDocuments.reduce((sum, doc) => sum + doc.earnings, 0);
  const totalDownloads = mockDocuments.reduce((sum, doc) => sum + doc.downloads, 0);

  return (
    <div className="space-y-6">
      {/* Header with stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-card shadow-card-academic">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Documents</CardTitle>
            <FileText className="h-4 w-4 text-academic-blue" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-academic-blue">{mockDocuments.length}</div>
            <p className="text-xs text-muted-foreground">Active documents</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card shadow-card-academic">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Downloads</CardTitle>
            <Download className="h-4 w-4 text-academic-blue" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-academic-blue">{totalDownloads}</div>
            <p className="text-xs text-muted-foreground">All time downloads</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card shadow-card-academic">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Document Earnings</CardTitle>
            <DollarSign className="h-4 w-4 text-academic-blue" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-academic-blue">${totalEarnings.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Total earnings</p>
          </CardContent>
        </Card>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input 
            placeholder="Search documents..." 
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-hero text-white">
                <Plus className="h-4 w-4 mr-2" />
                Upload Document
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Upload Study Document</DialogTitle>
              </DialogHeader>
              
              <form onSubmit={handleUpload} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="doc-title">Document Title *</Label>
                  <Input
                    id="doc-title"
                    placeholder="e.g., Advanced Calculus Study Guide"
                    value={newDocument.title}
                    onChange={(e) => setNewDocument(prev => ({ ...prev, title: e.target.value }))}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="doc-subject">Subject *</Label>
                  <Select value={newDocument.subject} onValueChange={(value) => setNewDocument(prev => ({ ...prev, subject: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects.map(subject => (
                        <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="doc-description">Description</Label>
                  <Textarea
                    id="doc-description"
                    placeholder="Describe what's included in your document..."
                    value={newDocument.description}
                    onChange={(e) => setNewDocument(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="doc-price">Price ($)</Label>
                  <Input
                    id="doc-price"
                    type="number"
                    step="0.01"
                    placeholder="9.99"
                    value={newDocument.price}
                    onChange={(e) => setNewDocument(prev => ({ ...prev, price: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="doc-file">Upload File *</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                    <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-sm text-muted-foreground mb-2">
                      Upload PDF, DOC, or PPT files (Max 10MB)
                    </p>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,.ppt,.pptx"
                      onChange={handleFileChange}
                      className="hidden"
                      id="file-upload"
                    />
                    <Label htmlFor="file-upload" className="cursor-pointer">
                      <Button type="button" variant="outline" size="sm">
                        Choose File
                      </Button>
                    </Label>
                    {newDocument.file && (
                      <div className="mt-4 text-sm">
                        <p className="font-medium">{newDocument.file.name}</p>
                        <p className="text-muted-foreground">{(newDocument.file.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button type="submit" className="flex-1 bg-gradient-hero text-white">
                    Upload Document
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Documents List */}
      <div className="space-y-4">
        {filteredDocuments.map((document) => (
          <Card key={document.id} className="shadow-card-academic hover:shadow-hover-academic transition-smooth">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-lg">{document.title}</h3>
                    <div className="text-right">
                      <div className="font-bold text-academic-blue text-lg">${document.price}</div>
                      <div className="text-sm text-muted-foreground">{document.fileType} • {document.fileSize}</div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge variant="secondary" className="bg-academic-blue/10 text-academic-blue">
                      {document.subject}
                    </Badge>
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Star className="h-3 w-3 text-yellow-500" />
                      {document.rating}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {document.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Download className="h-4 w-4" />
                      <span>{document.downloads} downloads</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <DollarSign className="h-4 w-4" />
                      <span>Earned: ${document.earnings.toFixed(2)}</span>
                    </div>
                    <span>Uploaded: {new Date(document.uploadDate).toLocaleDateString()}</span>
                  </div>
                </div>
                
                <div className="flex gap-2 flex-shrink-0">
                  <Button size="sm" variant="outline">
                    <Eye className="h-4 w-4 mr-2" />
                    Preview
                  </Button>
                  <Button size="sm" variant="outline">
                    Edit
                  </Button>
                  <Button size="sm" variant="outline">
                    Analytics
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DocumentManager;