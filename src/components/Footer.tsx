import { Train, Heart, MapPin } from "lucide-react";
import { routes } from "@/data/stationsData";

const Footer = () => {
  return (
    <footer className="w-full mt-auto">
      {/* Info Section */}
      <div className="bg-secondary/50 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <h3 className="font-semibold text-foreground mb-4 text-center">
            About This Calculator
          </h3>
          <div className="grid md:grid-cols-3 gap-6 text-sm text-muted-foreground">
            <div className="text-center">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
                <span className="text-primary font-bold">₹</span>
              </div>
              <p>Estimated fares based on Indian Railways fare structure</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-2">
                <MapPin className="w-5 h-5 text-accent" />
              </div>
              <p>{routes.length} major routes covering 65+ stations across India</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-2">
                <span className="text-success font-bold">✓</span>
              </div>
              <p>All classes from General to First AC supported</p>
            </div>
          </div>
          
          {/* Available Routes */}
          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-center text-sm text-muted-foreground mb-3">Available Routes:</p>
            <div className="flex flex-wrap justify-center gap-2">
              {routes.map((route) => (
                <span 
                  key={route.id}
                  className="px-3 py-1 rounded-full bg-card border border-border text-xs font-medium text-foreground"
                >
                  {route.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="railway-gradient py-4 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-primary-foreground">
          <div className="flex items-center gap-2 text-sm opacity-80">
            <Train className="w-4 h-4" />
            <span>Train Fare Calculator</span>
          </div>
          <div className="flex items-center gap-1 text-sm opacity-80">
            <span>Made with</span>
            <Heart className="w-4 h-4 fill-current text-railway-orange" />
            <span>for Indian Railways</span>
          </div>
          <div className="text-sm opacity-70">
            © 2026 • Educational Purpose
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
