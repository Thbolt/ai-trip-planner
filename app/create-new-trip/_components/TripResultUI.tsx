
import React from "react";
import { MapPin, Hotel, CalendarDays } from "lucide-react";

function TripResultUI({ trip }: { trip: any }) {
    if (!trip) return null;

    return (
        <div className="mt-4 w-full space-y-5">

            {/* Trip Overview */}
            <div className="bg-white rounded-xl p-4 shadow-sm">
                <h2 className="text-xl font-bold">
                    {trip.destination}
                </h2>

                <div className="grid grid-cols-2 gap-3 mt-4 text-sm">

                    <div>
                        <CalendarDays className="inline mr-2" />
                        {trip.duration}
                    </div>

                    <div>
                        <MapPin className="inline mr-2" />
                        {trip.origin}
                    </div>

                    <div>
                        Budget: {trip.budget}
                    </div>

                    <div>
                        Group: {trip.group_size}
                    </div>

                </div>
            </div>

            {/* Hotels */}
            <div>
                <h3 className="font-bold text-lg mb-3">
                    Recommended Stays
                </h3>

                <div className="space-y-3">
                    {trip.hotels?.map(
                        (hotel: any, index: number) => (
                            <div
                                key={index}
                                className="bg-white rounded-xl p-3 shadow-sm"
                            >
                                {hotel.hotel_image_url && (
                                    <img
                                        src={hotel.hotel_image_url}
                                        alt={hotel.hotel_name}
                                        className="w-full h-40 object-cover rounded-lg"
                                    />
                                )}

                                <h4 className="font-semibold mt-2">
                                    <Hotel className="inline mr-2" />
                                    {hotel.hotel_name}
                                </h4>

                                <p className="text-sm text-gray-500">
                                    {hotel.hotel_address}
                                </p>

                                <p className="text-sm mt-1">
                                    {hotel.price_per_night} / night
                                </p>

                                <p className="text-sm">
                                    Rating: {hotel.rating}
                                </p>

                                <p className="text-sm mt-2">
                                    {hotel.description}
                                </p>
                            </div>
                        )
                    )}
                </div>
            </div>

            {/* Day-wise itinerary */}
            <div>
                <h3 className="font-bold text-lg mb-3">
                    Your Day-wise Itinerary
                </h3>

                <div className="space-y-4">
                    {trip.itinerary?.map(
                        (day: any, index: number) => (
                            <div
                                key={index}
                                className="bg-white rounded-xl p-4 shadow-sm"
                            >
                                <h4 className="font-bold text-primary">
                                    Day {day.day}
                                </h4>

                                <p className="font-medium mt-2">
                                    {day.day_plan}
                                </p>

                                <p className="text-sm text-gray-500 mt-1">
                                    Best time: {day.best_time_to_visit_day}
                                </p>

                                <div className="mt-4 space-y-3">
                                    {day.activities?.map(
                                        (activity: any, i: number) => (
                                            <div
                                                key={i}
                                                className="border-l-2 border-primary pl-3"
                                            >
                                                <h5 className="font-semibold">
                                                    {activity.place_name}
                                                </h5>

                                                {activity.place_image_url && (
                                                    <img
                                                        src={activity.place_image_url}
                                                        alt={activity.place_name}
                                                        className="w-full h-32 object-cover rounded-lg mt-2"
                                                    />
                                                )}

                                                <p className="text-sm text-gray-600 mt-1">
                                                    {activity.place_details}
                                                </p>

                                                <p className="text-sm mt-2">
                                                    <strong>Address:</strong>{" "}
                                                    {activity.place_address}
                                                </p>

                                                <p className="text-sm">
                                                    <strong>Ticket:</strong>{" "}
                                                    {activity.ticket_pricing}
                                                </p>

                                                <p className="text-sm">
                                                    <strong>Travel time:</strong>{" "}
                                                    {activity.time_to_travel_to_each_location}
                                                </p>

                                                <p className="text-sm">
                                                    <strong>Best time:</strong>{" "}
                                                    {activity.best_time_to_visit}
                                                </p>
                                            </div>
                                        )
                                    )}
                                </div>
                            </div>
                        )
                    )}
                </div>
            </div>

        </div>
    );
}

export default TripResultUI;