import { Link, useLocation } from "react-router-dom";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

const Navigation = () => {
  const location = useLocation();

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl">
      <div
        className="backdrop-blur-md rounded-2xl shadow-lg border"
        style={{ backgroundColor: '#FEF9ED', borderColor: 'rgba(93, 82, 75, 0.3)', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}
      >
        <div className="flex h-16 items-center justify-between px-6">
          <Link to="/analyze" className="flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity" style={{ color: '#5D524B' }}>
            <Search className="h-4 w-4" />
            <span className="text-sm font-medium hidden sm:inline">Search</span>
          </Link>

          <Link to="/" className="absolute left-1/2 -translate-x-1/2">
            <span className="text-2xl font-bold" style={{ color: '#5D524B' }}>ErrorSolver</span>
          </Link>

          <div className="flex items-center gap-6">
            {[
              { path: "/", label: "Home" },
              { path: "/analyze", label: "Analyze" }
            ].map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className={cn(
                  "text-sm font-medium transition-opacity hidden sm:block",
                  location.pathname === path ? "opacity-100" : "opacity-70 hover:opacity-100"
                )}
                style={{ color: '#5D524B' }}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
