import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CaseStudyMMDU from "./pages/CaseStudyMMDU";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="bg-bg text-text font-sans min-h-screen selection:bg-accent selection:text-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/case-studies/sketch" element={<CaseStudyMMDU />} />
        </Routes>
      </div>
    </Router>
  );
}
