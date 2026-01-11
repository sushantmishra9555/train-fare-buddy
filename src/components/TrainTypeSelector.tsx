import { trainTypes, TrainType } from "@/data/stationsData";
import { cn } from "@/lib/utils";
import { Zap, Train, Gauge, Rocket } from "lucide-react";

interface TrainTypeSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

const getTrainIcon = (id: string) => {
  switch (id) {
    case "passenger":
      return Train;
    case "express":
      return Gauge;
    case "superfast":
      return Zap;
    case "rajdhani":
      return Rocket;
    default:
      return Train;
  }
};

const TrainTypeSelector = ({ value, onChange }: TrainTypeSelectorProps) => {
  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-foreground">
        Train Type (Optional)
      </label>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        {trainTypes.map((trainType) => {
          const Icon = getTrainIcon(trainType.id);
          return (
            <button
              key={trainType.id}
              onClick={() => onChange(trainType.id)}
              className={cn(
                "relative p-3 rounded-lg border-2 transition-all duration-200",
                "flex items-center gap-3",
                "hover:border-primary/50 hover:bg-secondary/50",
                value === trainType.id
                  ? "border-primary bg-primary/5 shadow-md"
                  : "border-border bg-background"
              )}
            >
              <Icon className={cn(
                "w-5 h-5 shrink-0",
                value === trainType.id ? "text-primary" : "text-muted-foreground"
              )} />
              <div className="text-left">
                <p className={cn(
                  "font-medium text-sm",
                  value === trainType.id ? "text-primary" : "text-foreground"
                )}>
                  {trainType.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {trainType.speed}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TrainTypeSelector;
