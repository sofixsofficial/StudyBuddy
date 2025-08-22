import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent mb-4 flex items-center gap-2">
              <span className="text-3xl">🤖</span> study buddy
            </div>
            <p className="text-background/80 mb-6">
              Your AI-powered companion for academic excellence and personalized learning.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-background/60 hover:text-background cursor-pointer transition-smooth" />
              <Twitter className="h-5 w-5 text-background/60 hover:text-background cursor-pointer transition-smooth" />
              <Instagram className="h-5 w-5 text-background/60 hover:text-background cursor-pointer transition-smooth" />
              <Linkedin className="h-5 w-5 text-background/60 hover:text-background cursor-pointer transition-smooth" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Study Tools</h3>
            <ul className="space-y-2 text-background/80">
              <li><a href="#" className="hover:text-background transition-smooth">Homework Q&A</a></li>
              <li><a href="#" className="hover:text-background transition-smooth">Notebank</a></li>
              <li><a href="#" className="hover:text-background transition-smooth">Book Guides</a></li>
              <li><a href="#" className="hover:text-background transition-smooth">Video Tutoring</a></li>
            </ul>
          </div>

          {/* For Educators */}
          <div>
            <h3 className="font-semibold mb-4">For Educators</h3>
            <ul className="space-y-2 text-background/80">
              <li><a href="#" className="hover:text-background transition-smooth">Become a Tutor</a></li>
              <li><a href="#" className="hover:text-background transition-smooth">Educator Portal</a></li>
              <li><a href="#" className="hover:text-background transition-smooth">Sell Documents</a></li>
              <li><a href="#" className="hover:text-background transition-smooth">Pricing</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-background/80">
              <li><a href="#" className="hover:text-background transition-smooth">Help Center</a></li>
              <li><a href="#" className="hover:text-background transition-smooth">Contact Us</a></li>
              <li><a href="#" className="hover:text-background transition-smooth">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-background transition-smooth">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-12 pt-8 text-center text-background/60">
          <p>&copy; 2024 study buddy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;