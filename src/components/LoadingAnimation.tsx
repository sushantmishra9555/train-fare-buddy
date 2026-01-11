import { Train } from "lucide-react";

const LoadingAnimation = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12 animate-fade-up">
      <div className="relative">
        {/* Track */}
        <div className="w-48 h-1 bg-border rounded-full overflow-hidden">
          <div className="h-full w-full bg-gradient-to-r from-primary via-accent to-primary animate-pulse" />
        </div>
        
        {/* Train Icon */}
        <div className="absolute -top-4 left-0 animate-train-move">
          <div className="relative">
            <Train className="w-8 h-8 text-primary" />
            <div className="absolute inset-0 animate-pulse-ring">
              <div className="w-8 h-8 rounded-full border-2 border-primary/30" />
            </div>
          </div>
        </div>
      </div>
      
      <p className="mt-8 text-muted-foreground font-medium animate-pulse">
        Calculating your fare...
      </p>
      
      <div className="flex gap-1 mt-3">
        <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }} />
        <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "150ms" }} />
        <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "300ms" }} />
      </div>
    </div>
  );
};

export default LoadingAnimation;
