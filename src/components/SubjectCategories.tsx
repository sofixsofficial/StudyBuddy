import { useState } from "react";
import { Book, Calculator, Palette, Code, Globe, Microscope, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const SubjectCategories = () => {
  const subjects = [
    { 
      name: "All Subjects", 
      icon: Book, 
      color: "text-academic-purple",
      route: "/subjects/all"
    },
    { 
      name: "Business", 
      icon: Calculator, 
      color: "text-academic-blue",
      route: "/subjects/business",
      subcategories: [
        "Accounting", "Finance", "Marketing", "Management", "Economics",
        "Business Law", "Operations", "Entrepreneurship"
      ]
    },
    { 
      name: "Humanities", 
      icon: Palette, 
      color: "text-academic-pink",
      route: "/subjects/humanities",
      subcategories: [
        "History", "Philosophy", "Literature", "Art History", "Music",
        "Cultural Studies", "Religious Studies", "Anthropology"
      ]
    },
    { 
      name: "Mathematics", 
      icon: Calculator, 
      color: "text-academic-cyan",
      route: "/subjects/mathematics",
      subcategories: [
        "Algebra", "Calculus", "Geometry", "Statistics", "Trigonometry",
        "Linear Algebra", "Discrete Math", "Number Theory"
      ]
    },
    { 
      name: "Programming", 
      icon: Code, 
      color: "text-academic-purple",
      route: "/subjects/programming",
      subcategories: [
        "Python", "Java", "JavaScript", "C++", "React", "Node.js",
        "Data Structures", "Algorithms", "Web Development"
      ]
    },
    { 
      name: "Science", 
      icon: Microscope, 
      color: "text-academic-blue",
      route: "/subjects/science",
      subcategories: [
        "Physics", "Chemistry", "Biology", "Earth Science", "Astronomy",
        "Environmental Science", "Geology", "Oceanography"
      ]
    },
    { 
      name: "Writing", 
      icon: Globe, 
      color: "text-academic-pink",
      route: "/subjects/writing",
      subcategories: [
        "Essay Writing", "Creative Writing", "Technical Writing", "Research Papers",
        "Grammar", "Literature Analysis", "Journalism", "Poetry"
      ]
    },
  ];

  return (
    <div className="bg-white border-b border-border">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center space-x-1 overflow-x-auto">
          {subjects.map((subject, index) => {
            const Icon = subject.icon;
            
            if (subject.subcategories) {
              return (
                <DropdownMenu key={index}>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="flex items-center space-x-2 whitespace-nowrap hover:bg-gradient-card transition-smooth min-w-fit"
                    >
                      <Icon className={`h-4 w-4 ${subject.color}`} />
                      <span className="text-sm font-medium">{subject.name}</span>
                      <ChevronDown className="h-3 w-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 bg-background border shadow-card-academic">
                    <Link to={subject.route}>
                      <DropdownMenuItem className="font-medium">
                        All {subject.name}
                      </DropdownMenuItem>
                    </Link>
                    {subject.subcategories.map((sub, subIndex) => (
                      <DropdownMenuItem key={subIndex} className="hover:bg-gradient-card">
                        {sub}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              );
            }

            return (
              <Link key={index} to={subject.route}>
                <Button
                  variant="ghost"
                  className="flex items-center space-x-2 whitespace-nowrap hover:bg-gradient-card transition-smooth min-w-fit"
                >
                  <Icon className={`h-4 w-4 ${subject.color}`} />
                  <span className="text-sm font-medium">{subject.name}</span>
                </Button>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SubjectCategories;