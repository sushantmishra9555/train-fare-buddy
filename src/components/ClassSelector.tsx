import { trainClasses, TrainClass } from "@/data/stationsData";
import { cn } from "@/lib/utils";

interface ClassSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

const ClassSelector = ({ value, onChange }: ClassSelectorProps) => {
  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-foreground">
        Select Travel Class
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
        {trainClasses.map((trainClass) => (
          <button
            key={trainClass.id}
            onClick={() => onChange(trainClass.id)}
            className={cn(
              "relative p-3 rounded-lg border-2 transition-all duration-200",
              "flex flex-col items-center gap-1 text-center",
              "hover:border-primary/50 hover:bg-secondary/50",
              value === trainClass.id
                ? "border-primary bg-primary/5 shadow-md"
                : "border-border bg-background"
            )}
          >
            {value === trainClass.id && (
              <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                <svg className="w-2.5 h-2.5 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            )}
            <span className={cn(
              "text-lg font-bold",
              value === trainClass.id ? "text-primary" : "text-foreground"
            )}>
              {trainClass.code}
            </span>
            <span className="text-xs text-muted-foreground line-clamp-1">
              {trainClass.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ClassSelector;
