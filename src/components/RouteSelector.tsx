import { routes, Route } from "@/data/stationsData";
import { cn } from "@/lib/utils";
import { Map, ChevronDown } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface RouteSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

const RouteSelector = ({ value, onChange }: RouteSelectorProps) => {
  const selectedRoute = routes.find(r => r.id === value);

  return (
    <div className="w-full">
      <label className="text-sm font-medium text-foreground flex items-center gap-2 mb-2">
        <Map className="w-4 h-4 text-primary" />
        Select Route
      </label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full h-12 bg-background border-2 border-border hover:border-primary/50 transition-colors">
          <SelectValue placeholder="Choose a railway route" />
        </SelectTrigger>
        <SelectContent className="bg-card border-border">
          {routes.map((route) => (
            <SelectItem 
              key={route.id} 
              value={route.id}
              className="py-3 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className={cn("w-3 h-3 rounded-full", route.color)} />
                <span className="font-medium">{route.name}</span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      
      {/* Route Visual Indicator */}
      {selectedRoute && (
        <div className="mt-4 flex items-center justify-center gap-3">
          <div className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-full border",
            "bg-primary/5 border-primary/20"
          )}>
            <div className="w-2 h-2 rounded-full bg-success" />
            <span className="text-sm font-medium text-primary">{selectedRoute.from}</span>
          </div>
          <div className={cn(
            "w-12 h-0.5 rounded-full",
            selectedRoute.color.replace("bg-", "bg-")
          )} style={{ background: `linear-gradient(to right, hsl(var(--primary)), hsl(var(--accent)))` }} />
          <div className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-full border",
            "bg-accent/5 border-accent/20"
          )}>
            <div className="w-2 h-2 rounded-full bg-accent" />
            <span className="text-sm font-medium text-accent">{selectedRoute.to}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default RouteSelector;
