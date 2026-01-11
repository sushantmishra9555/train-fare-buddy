import {
  FareBreakdown,
  stations,
  trainClasses,
  trainTypes,
  getTrainsByRoute
} from "@/data/stationsData";
import { cn } from "@/lib/utils";
import {
  IndianRupee,
  MapPin,
  Route,
  Clock,
  Train,
  ArrowRight,
  Info
} from "lucide-react";
import TrainRecommendations from "./TrainRecommendations";

interface FareResultProps {
  fareBreakdown: FareBreakdown;
  sourceId: string;
  destId: string;
  classId: string;
  trainTypeId: string;
  routeId: string;
}

const FareResult = ({
  fareBreakdown,
  sourceId,
  destId,
  classId,
  trainTypeId,
  routeId
}: FareResultProps) => {
  const sourceStation = stations.find(s => s.id === sourceId);
  const destStation = stations.find(s => s.id === destId);
  const trainClass = trainClasses.find(c => c.id === classId);
  const trainType = trainTypes.find(t => t.id === trainTypeId);

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Main Fare Card */}
      <div className="card-railway p-6 overflow-hidden">
        {/* Header with route */}
        <div className="flex items-center gap-4 mb-6 pb-4 border-b border-border">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <div className="station-dot shrink-0" />
            <div className="min-w-0">
              <p className="font-bold text-foreground">{sourceStation?.code}</p>
              <p className="text-xs text-muted-foreground truncate">{sourceStation?.name}</p>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center gap-2 shrink-0">
            <div className="h-0.5 flex-1 bg-gradient-to-r from-accent to-primary rounded-full max-w-[60px]" />
            <Train className="w-5 h-5 text-primary animate-train-move" />
            <div className="h-0.5 flex-1 bg-gradient-to-l from-accent to-primary rounded-full max-w-[60px]" />
          </div>

          <div className="flex items-center gap-2 flex-1 justify-end min-w-0">
            <div className="min-w-0 text-right">
              <p className="font-bold text-foreground">{destStation?.code}</p>
              <p className="text-xs text-muted-foreground truncate">{destStation?.name}</p>
            </div>
            <div className="station-dot shrink-0" />
          </div>
        </div>

        {/* Distance and Class Info */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="text-center p-3 rounded-lg bg-secondary/50">
            <Route className="w-5 h-5 mx-auto mb-1 text-primary" />
            <p className="text-xl md:text-2xl font-bold text-foreground">{fareBreakdown.distance}</p>
            <p className="text-xs text-muted-foreground">Kilometers</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-secondary/50">
            <MapPin className="w-5 h-5 mx-auto mb-1 text-accent" />
            <p className="text-lg font-bold text-foreground">{trainClass?.code}</p>
            <p className="text-xs text-muted-foreground truncate">{trainClass?.name}</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-secondary/50">
            <Clock className="w-5 h-5 mx-auto mb-1 text-railway-blue-light" />
            <p className="text-sm md:text-lg font-bold text-foreground">{trainType?.name}</p>
            <p className="text-xs text-muted-foreground">{trainType?.speed}</p>
          </div>
        </div>

        {/* Total Fare */}
        <div className="railway-gradient rounded-xl p-6 text-center text-primary-foreground mb-6">
          <p className="text-sm opacity-80 mb-1">Estimated Total Fare</p>
          <div className="flex items-center justify-center gap-1">
            <IndianRupee className="w-6 md:w-8 h-6 md:h-8" />
            <span className="text-4xl md:text-5xl font-bold font-display">
              {fareBreakdown.totalFare}
            </span>
          </div>
          <p className="text-xs opacity-70 mt-2">*Fare is indicative and may vary</p>
        </div>

        {/* Fare Breakdown */}
        <div className="space-y-3">
          <h4 className="font-semibold text-foreground flex items-center gap-2">
            <Info className="w-4 h-4 text-muted-foreground" />
            Fare Breakdown
          </h4>
          <div className="bg-secondary/30 rounded-lg p-4 space-y-2">
            <FareRow label="Base Fare" amount={fareBreakdown.baseFare} />
            <FareRow label="Class Charge" amount={fareBreakdown.classCharge} />
            {fareBreakdown.superfastCharge > 0 && (
              <FareRow label="Superfast Charge" amount={fareBreakdown.superfastCharge} />
            )}
            {fareBreakdown.reservationCharge > 0 && (
              <FareRow label="Reservation Charge" amount={fareBreakdown.reservationCharge} />
            )}
            {fareBreakdown.gst > 0 && (
              <FareRow label="GST (5%)" amount={fareBreakdown.gst} />
            )}
            <div className="pt-2 border-t border-border">
              <FareRow
                label="Total"
                amount={fareBreakdown.totalFare}
                isTotal
              />
            </div>
          </div>
        </div>
      </div>

      {/* Train Recommendations */}
      <TrainRecommendations routeId={routeId} />
    </div>
  );
};

interface FareRowProps {
  label: string;
  amount: number;
  isTotal?: boolean;
}

const FareRow = ({ label, amount, isTotal }: FareRowProps) => (
  <div className={cn(
    "flex items-center justify-between",
    isTotal && "font-bold text-foreground"
  )}>
    <span className={isTotal ? "text-foreground" : "text-muted-foreground"}>
      {label}
    </span>
    <span className={cn(
      "flex items-center gap-0.5",
      isTotal ? "text-primary" : "text-foreground"
    )}>
      <IndianRupee className="w-3 h-3" />
      {amount}
    </span>
  </div>
);

export default FareResult;

