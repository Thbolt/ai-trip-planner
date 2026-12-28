"use client"
import React, { useState } from 'react';
import { Timeline } from '@/components/ui/timeline';
import HotelCardItem from './HotelCardItem';
import PlaceCardItem from './PlaceCardItem';
import { useTripDetail } from '@/app/Provider';
import { TripInfo } from './Chatbox';
import { useEffect } from 'react';
import Image from 'next/image';
import { ArrowDownLeft, ArrowLeft } from 'lucide-react';

// const Trip_Data = {
//     "budget":
//         "Cheap / Cost-conscious (Estimated total: INR 4,000-6,000 including stay, food, and local transport)",
//     "destination": "Lonavala",
//     "duration": "2 days",
//     "group_size": "1 person (Solo)",
//     "origin": "Panvel",
//     "hotels": [
//         {
//             "hotel_name":
//                 "Budget Hotels/Hostels in Lonavala(Estimated)",
//             "hotel_address":
//                 "Lonavala, Maharashtra 410401 (Exact address unverified)",
//             "price_per_night": "INR 800-1,500 (Estimated)",
//             "hotel_image_url": "",
//             "geo_coordinates": {
//                 "latitude": "18.7542",
//                 "longitude": "73.2079",
//             },
//             "rating": 0,
//             "description":
//                 "Estimated budget accommodation suitable for solo travelers. Actual availability, price, and rating subject to verification. Coordinates are approximate city center.",
//         },
//     ],
//     "itinerary": [
//         {
//             "day": 1,
//             "day_plan":
//                 "Adventure and sightseeing focused day starting with Tiger's Leap, followed by Bhushi Dam and Lion's Point",
//             "best_time_to_visit_day":
//                 "Early morning to evening (8:00 AM - 6:00 PM)",
//             "activities": [
//                 {
//                     "place_name": "Tiger's Leap",
//                     "place_details": "Popular viewpoint offering panoramic valley views and adventure spot; free entry",
//                     "place_image_url": "",
//                     "geo_coordinates": {
//                         "latitude": "18.7597",
//                         "longitude": "73.3846",
//                     },
//                     "place_address": "Tiger's Leap, Lonavala, Maharashtra",
//                     "ticket_pricing": "Free",
//                     "time_to_travel_to_each_location": "Approx. 30-45 mins from Lonavala town center",
//                     "best_time_to_visit": "8:00 AM - 10:00 AM",
//                 },
//                 {
//                     "place_name": "Bhushi Dam",
//                     "place_details": "Scenic dam area ideal for sightseeing and relaxing by water; can be slippery during monsoon",
//                     "place_image_url": "",
//                     "geo_coordinates": {
//                         "latitude": "18.7506",
//                         "longitude": "73.3836",
//                     },
//                     "place_address": "Bhushi Dam, Lonavala, Maharashtra",
//                     "ticket_pricing": "Free",
//                     "time_to_travel_to_each_location": "Approx. 15 mins from Tiger's Leap",
//                     "best_time_to_visit": "11:00 AM - 2:00 PM",
//                 },
//                 {
//                     "place_name": "Lion's Point",
//                     "place_details": "Viewpoint with stunning views of the Western Ghats; good for photography and relaxation",
//                     "place_image_url": "",
//                     "geo_coordinates": {
//                         "latitude": "18.7421",
//                         "longitude": "73.3823",
//                     },
//                     "place_address": "Lion's Point, Lonavala, Maharashtra",
//                     "ticket_pricing": "Free",
//                     "time_to_travel_to_each_location": "Approx. 20 mins from Bhushi Dam",
//                     "best_time_to_visit": "4:00 PM - 6:00 PM",
//                 },
//             ],
//         },
//         {
//             "day": 2,
//             "day_plan":
//                 "Relaxation and cultural sightseeing including Lonavala Lake, Karla Caves, and local market",
//             "best_time_to_visit_day":
//                 "Morning to afternoon (8:00 AM - 4:00 PM) before return to Panvel",
//             "activities": [
//                 {
//                     "place_name": "Lonavala Lake",
//                     "place_details":
//                         "Peaceful lake surrounded by greenery; ideal for morning relaxation",
//                     "place_image_url": "",
//                     "geo_coordinates": {
//                         "latitude": "18.7526",
//                         "longitude": "73.2171",
//                     },
//                     "place_address": "Lonavala Lake, Lonavala, Maharashtra",
//                     "ticket_pricing": "Free",
//                     "time_to_travel_to_each_location":
//                         "Approx. 10-15 mins from hotel",
//                     "best_time_to_visit": "8:00 AM - 10:00 AM",
//                 },
//                 {
//                     "place_name": "Karla Caves",
//                     "place_details": "Ancient Buddhist rock-cut caves; involves climbing steps (light adventure) and historical sightseeing",
//                     "place_image_url": "",
//                     "geo_coordinates": {
//                         "latitude": "18.7705",
//                         "longitude": "73.4726",
//                     },
//                     "place_address": "Karla Caves, near Lonavala, Maharashtra",
//                     'ticket_pricing': "Approx. INR 25-100 for Indians (Estimated)",
//                     "time_to_travel_to_each_location": "Approx. 45 mins - 1 hour from Lonavala Lake",
//                     "best_time_to_visit": "10:30 AM - 1:00 PM",
//                 },
//                 {
//                     "place_name": "Lonavala Local Market",
//                     "place_details": "Local market for chikki, fudge, and souvenirs; relaxed evening stroll",
//                     "place_image_url": "",
//                     "geo_coordinates": {
//                         "latitude": "18.7542",
//                         "longitude": "73.2079",
//                     },
//                     "place_address": "Lonavala Market, Lonavala, Maharashtra",
//                     "ticket_pricing": "Free (shopping expenses extra)",
//                     "time_to_travel_to_each_location": "Approx. 30 mins from Karla Caves back to town",
//                     "best_time_to_visit": "2:00 PM - 4:00 PM",
//                 },
//             ],
//         },
//     ],
// }

function Itinerary() {
    const tripDetailContext = useTripDetail();
    const tripDetailInfo = tripDetailContext?.tripDetailInfo;
    const [tripData, setTripData] = useState<TripInfo | null>(null)

    useEffect(() => {
        tripDetailInfo && setTripData(tripDetailInfo);
    }, [tripDetailInfo])

    const data = tripData ? [
        {
            title: "Recommended Stays",
            content: (
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4 w-fit'>
                    
                    {tripDetailInfo?.hotels.map((hotel, index) => (
                        <HotelCardItem hotel={hotel} key={index}/>
                    ))}
                </div>
            ),
        },
        ...tripData?.itinerary.map((dayData) => ({
            title: `Day ${dayData?.day}`,
            content: (
                <div>
                    <h2 className='text-xl font-bold pb-5'>Best Time: {dayData?.best_time_to_visit_day}</h2>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        {dayData?.activities.map((activity, index) => (
                            <PlaceCardItem key={index} activity={activity} />
                        ))}
                    </div>
                </div>
            )
        }))
    ] : [];
    return (
        <div className="relative w-full overflow-y-auto overflow-x-hidden">

            {/*@ts-ignore */}
            {tripData ? <Timeline data={data} tripData={tripData} />
                :

                <div>
                    <h2 className='flex gap-2 items-center absolute top-5 left-5 text-3xl font-bold'><ArrowDownLeft/>Getting to know you build the perfect trip here...</h2>
                    <Image src={'/travel2.jpg'} width={1000} height={800} alt={'Travel'} className="object-cover rounded-3xl" />
                </div>
            }
        </div>
    );
}

export default Itinerary