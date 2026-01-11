import { useState } from "react";
import { Check, ChevronDown, MapPin } from "lucide-react";
import { Station } from "@/data/stationsData";
import { cn } from "@/lib/utils";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface StationSelectorProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder: string;
  excludeStation?: string;
  icon?: "source" | "destination";
  stations: Station[];
}

const StationSelector = ({
  value,
  onChange,
  label,
  placeholder,
  excludeStation,
  icon = "source",
  stations,
}: StationSelectorProps) => {
  const [open, setOpen] = useState(false);

  const selectedStation = stations.find((s) => s.id === value);
  const filteredStations = excludeStation
    ? stations.filter((s) => s.id !== excludeStation)
    : stations;

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground flex items-center gap-2">
        <MapPin className={cn(
          "w-4 h-4",
          icon === "source" ? "text-success" : "text-railway-orange"
        )} />
        {label}
      </label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            role="combobox"
            aria-expanded={open}
            className={cn(
              "w-full flex items-center justify-between px-4 py-3.5 rounded-lg",
              "border-2 transition-all duration-200",
              "bg-background hover:bg-secondary/50",
              open
                ? "border-primary ring-2 ring-primary/20"
                : "border-border hover:border-primary/50",
              !value && "text-muted-foreground"
            )}
          >
            <div className="flex items-center gap-3 overflow-hidden">
              {selectedStation ? (
                <>
                  <span className="font-semibold text-foreground shrink-0">
                    {selectedStation.code}
                  </span>
                  <div className="flex flex-col overflow-hidden">
                    <span className="text-foreground truncate">
                      {selectedStation.name}
                    </span>
                    {selectedStation.nameHindi && (
                      <span className="text-xs text-muted-foreground truncate">
                        {selectedStation.nameHindi}
                      </span>
                    )}
                  </div>
                </>
              ) : (
                <span>{placeholder}</span>
              )}
            </div>
            <ChevronDown className={cn(
              "h-4 w-4 shrink-0 transition-transform duration-200 ml-2",
              open && "rotate-180"
            )} />
          </button>
        </PopoverTrigger>
        <PopoverContent className="w-[320px] p-0 bg-card border-border shadow-lg" align="start">
          <Command className="bg-transparent">
            <CommandInput
              placeholder="Search station..."
              className="border-b border-border"
            />
            <CommandList className="max-h-[280px]">
              <CommandEmpty>No station found.</CommandEmpty>
              <CommandGroup>
                {filteredStations.map((station) => (
                  <CommandItem
                    key={station.id}
                    value={`${station.name} ${station.code}`}
                    onSelect={() => {
                      onChange(station.id);
                      setOpen(false);
                    }}
                    className="flex items-center gap-3 py-3 cursor-pointer hover:bg-secondary"
                  >
                    <div className={cn(
                      "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors shrink-0",
                      value === station.id
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border"
                    )}>
                      {value === station.id && <Check className="w-3 h-3" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-primary shrink-0">
                          {station.code}
                        </span>
                        <span className="text-foreground truncate">{station.name}</span>
                      </div>
                      {station.nameHindi && (
                        <div className="text-xs text-muted-foreground mt-0.5 truncate">
                          {station.nameHindi}
                        </div>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground shrink-0">
                      {station.distanceFromOrigin} km
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default StationSelector;
