import { useState, useCallback, useMemo } from "react";
import { ArrowUpDown, Calculator, AlertCircle } from "lucide-react";
import { calculateFare, FareBreakdown, getStationsByRoute } from "@/data/stationsData";
import RouteSelector from "./RouteSelector";
import StationSelector from "./StationSelector";
import ClassSelector from "./ClassSelector";
import TrainTypeSelector from "./TrainTypeSelector";
import FareResult from "./FareResult";
import LoadingAnimation from "./LoadingAnimation";
import { cn } from "@/lib/utils";

const FareCalculator = () => {
  const [selectedRoute, setSelectedRoute] = useState("kanpur-lucknow");
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [trainClass, setTrainClass] = useState("sleeper");
  const [trainType, setTrainType] = useState("express");
  const [fareResult, setFareResult] = useState<FareBreakdown | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [error, setError] = useState("");

  // Get stations for the selected route
  const routeStations = useMemo(() => {
    return getStationsByRoute(selectedRoute);
  }, [selectedRoute]);

  const handleRouteChange = useCallback((routeId: string) => {
    setSelectedRoute(routeId);
    setSource("");
    setDestination("");
    setFareResult(null);
    setError("");
  }, []);

  const handleSwapStations = useCallback(() => {
    const temp = source;
    setSource(destination);
    setDestination(temp);
    setFareResult(null);
    setError("");
  }, [source, destination]);

  const handleCalculate = useCallback(() => {
    // Validation
    if (!source || !destination) {
      setError("Please select both source and destination stations");
      return;
    }

    if (source === destination) {
      setError("Source and destination cannot be the same");
      return;
    }

    setError("");
    setIsCalculating(true);
    setFareResult(null);

    // Simulate calculation delay for UX
    setTimeout(() => {
      const result = calculateFare(source, destination, trainClass, trainType);
      setFareResult(result);
      setIsCalculating(false);
    }, 1200);
  }, [source, destination, trainClass, trainType]);

  const handleReset = useCallback(() => {
    setSource("");
    setDestination("");
    setTrainClass("sleeper");
    setTrainType("express");
    setFareResult(null);
    setError("");
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Calculator Card */}
      <div className="card-railway p-6 md:p-8">
        {/* Route Selection */}
        <div className="mb-6 pb-6 border-b border-border">
          <RouteSelector value={selectedRoute} onChange={handleRouteChange} />
        </div>

        {/* Station Selection */}
        <div className="grid md:grid-cols-[1fr,auto,1fr] gap-4 items-end mb-6">
          <StationSelector
            value={source}
            onChange={(val) => {
              setSource(val);
              setFareResult(null);
              setError("");
            }}
            label="From Station"
            placeholder="Select source station"
            excludeStation={destination}
            icon="source"
            stations={routeStations}
          />

          {/* Swap Button */}
          <button
            onClick={handleSwapStations}
            disabled={!source && !destination}
            className={cn(
              "p-3 rounded-full border-2 border-border transition-all duration-200",
              "hover:border-primary hover:bg-primary/5 hover:rotate-180",
              "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:rotate-0",
              "self-end md:self-center md:mt-6"
            )}
            aria-label="Swap stations"
          >
            <ArrowUpDown className="w-5 h-5 text-muted-foreground" />
          </button>

          <StationSelector
            value={destination}
            onChange={(val) => {
              setDestination(val);
              setFareResult(null);
              setError("");
            }}
            label="To Station"
            placeholder="Select destination station"
            excludeStation={source}
            icon="destination"
            stations={routeStations}
          />
        </div>

        {/* Station Count Info */}
        <div className="mb-6 text-center">
          <span className="text-sm text-muted-foreground">
            {routeStations.length} stations available on this route
          </span>
        </div>

        {/* Class Selection */}
        <div className="mb-6">
          <ClassSelector value={trainClass} onChange={setTrainClass} />
        </div>

        {/* Train Type Selection */}
        <div className="mb-8">
          <TrainTypeSelector value={trainType} onChange={setTrainType} />
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center gap-3 animate-shake">
            <AlertCircle className="w-5 h-5 text-destructive shrink-0" />
            <p className="text-sm text-destructive font-medium">{error}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleCalculate}
            disabled={isCalculating}
            className={cn(
              "flex-1 btn-railway text-primary-foreground px-8 py-4 rounded-xl text-lg",
              "disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
            )}
          >
            <Calculator className="w-5 h-5" />
            {isCalculating ? "Calculating..." : "Calculate Fare"}
          </button>
          
          <button
            onClick={handleReset}
            className={cn(
              "px-6 py-4 rounded-xl border-2 border-border font-semibold",
              "text-muted-foreground hover:text-foreground hover:border-primary/50",
              "transition-all duration-200 hover:bg-secondary/50"
            )}
          >
            Reset
          </button>
        </div>
      </div>

      {/* Results Section */}
      <div className="mt-8">
        {isCalculating && <LoadingAnimation />}
        
        {fareResult && !isCalculating && (
          <FareResult
            fareBreakdown={fareResult}
            sourceId={source}
            destId={destination}
            classId={trainClass}
            trainTypeId={trainType}
            routeId={selectedRoute}
          />
        )}
      </div>
    </div>
  );
};

export default FareCalculator;
