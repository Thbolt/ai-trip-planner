
import { Button } from "@/components/ui/button";
import { Globe2 } from "lucide-react";
import React from "react";

type FinalUIProps = {
    onViewTrip: () => void;
    loading?: boolean;
};

function FinalUI({
    onViewTrip,
    loading = false,
}: FinalUIProps) {
    return (
        <div className="flex flex-col items-center justify-center mt-6 p-6 bg-white rounded-xl">
            <Globe2 className="text-primary h-10 w-10 animate-bounce" />

            <h2 className="mt-3 text-lg font-semibold text-primary">
                Ready to plan your dream trip?
            </h2>

            <p className="text-gray-500 text-sm text-center mt-1">
                We've collected your travel preferences.
                Let's create your personalized itinerary.
            </p>

            <Button
                disabled={loading}
                onClick={onViewTrip}
                className="mt-4 w-full"
            >
                {loading ? "Generating trip..." : "Generate Itinerary"}
            </Button>
        </div>
    );
}

export default FinalUI;
