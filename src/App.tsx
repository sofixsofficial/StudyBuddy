import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import Subjects from "./pages/Subjects";
import QuestionDetail from "./pages/QuestionDetail";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import BecomeTutor from "./pages/BecomeTutor";
import SellDocs from "./pages/SellDocs";
import Educators from "./pages/Educators";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
 

 
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/subjects/:subject" element={<Subjects />} />
          <Route path="/question/:id" element={<QuestionDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/become-tutor" element={<BecomeTutor />} />
          <Route path="/sell-docs" element={<SellDocs />} />
          <Route path="/educators" element={<Educators />} />
 
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>

  </QueryClientProvider>
);

export default App;
