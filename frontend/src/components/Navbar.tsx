import { Link, useLocation } from "react-router-dom";
import { Activity } from "lucide-react";
import { cn } from "../utils/utils";

export default function Navbar() {
  const location = useLocation();
  const isLanding = location.pathname === "/";

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-primary-600 hover:text-primary-700 transition-colors">
          <Activity className="h-6 w-6" />
          <span className="font-bold text-xl tracking-tight">MedConnect<span className="text-slate-800">-AI</span></span>
        </Link>
        
        <div className="flex items-center gap-4">
          {isLanding && (
            <Link 
              to="/upload" 
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                "bg-primary-600 text-white hover:bg-primary-700 hover:shadow-md"
              )}
            >
              Analyze Report
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
