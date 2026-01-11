import { Train, MapPin } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const Header = () => {
  return (
    <header className="w-full">
      {/* Top Bar */}
      <div className="railway-gradient py-2 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary-foreground/80 text-sm">
            <MapPin className="w-4 h-4" />
            <span className="hidden sm:inline">Multiple Routes Available</span>
            <span className="sm:hidden">Pan-India Routes</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-primary-foreground/80 text-sm hidden sm:block">
              Indian Railways Fare Calculator
            </div>
            <ThemeToggle />
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-card border-b border-border py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center gap-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl railway-gradient flex items-center justify-center">
                <Train className="w-7 h-7 text-primary-foreground" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-accent flex items-center justify-center">
                <span className="text-xs font-bold text-accent-foreground">₹</span>
              </div>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold font-display text-foreground">
                Train Fare Calculator
              </h1>
              <p className="text-muted-foreground text-sm md:text-base">
                Calculate estimated fares across India
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
