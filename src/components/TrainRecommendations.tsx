import { Train, Clock, Calendar } from "lucide-react";
import { getTrainsByRoute, SampleTrain, trainTypes } from "@/data/stationsData";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";

interface TrainRecommendationsProps {
    routeId: string;
}

const TrainRecommendations = ({ routeId }: TrainRecommendationsProps) => {
    const trains = getTrainsByRoute(routeId);

    if (trains.length === 0) {
        return null;
    }

    const getTrainTypeBadgeVariant = (type: string) => {
        switch (type) {
            case "rajdhani":
                return "default";
            case "superfast":
                return "secondary";
            case "express":
                return "outline";
            default:
                return "outline";
        }
    };

    const getTrainTypeLabel = (typeId: string) => {
        const trainType = trainTypes.find(t => t.id === typeId);
        return trainType ? trainType.name : typeId;
    };

    return (
        <div className="mt-8 animate-fade-up">
            <div className="flex items-center gap-2 mb-4">
                <Train className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-semibold text-foreground">
                    Recommended Trains
                </h3>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                {trains.map((train: SampleTrain) => (
                    <Card key={train.number} className="p-4 hover:shadow-lg transition-shadow duration-200">
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="font-bold text-lg text-primary">
                                        {train.number}
                                    </span>
                                    <Badge variant={getTrainTypeBadgeVariant(train.type)}>
                                        {getTrainTypeLabel(train.type)}
                                    </Badge>
                                </div>
                                <h4 className="font-semibold text-foreground">
                                    {train.name}
                                </h4>
                            </div>
                        </div>

                        <div className="space-y-2 text-sm">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Clock className="w-4 h-4" />
                                    <span>Departure</span>
                                </div>
                                <span className="font-semibold text-foreground">
                                    {train.departure}
                                </span>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Clock className="w-4 h-4" />
                                    <span>Arrival</span>
                                </div>
                                <span className="font-semibold text-foreground">
                                    {train.arrival}
                                </span>
                            </div>

                            <div className="flex items-center justify-between pt-2 border-t border-border">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Calendar className="w-4 h-4" />
                                    <span>Duration</span>
                                </div>
                                <span className="font-semibold text-primary">
                                    {train.duration}
                                </span>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            <p className="text-xs text-muted-foreground mt-4 text-center">
                Train timings are indicative and may vary. Please check official sources for accurate schedules.
            </p>
        </div>
    );
};

export default TrainRecommendations;
