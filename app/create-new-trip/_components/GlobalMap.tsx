import React, { useEffect, useRef } from "react";
import 'mapbox-gl/dist/mapbox-gl.css';
import mapboxgl from 'mapbox-gl';
import { useTripDetail } from "@/app/Provider";
import { Activity, Itinerary } from "./Chatbox";

function GlobalMap() {

    const mapContainerRef = useRef<HTMLDivElement | null>(null);
    const mapRef = useRef<mapboxgl.Map | null>(null);
    const tripDetailContext = useTripDetail();

    useEffect(() => {
        mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_API_KEY;

        if (!mapboxgl.accessToken) {
            console.log("Access Token is missing");
        }

        if(!mapRef.current){
            mapRef.current = new mapboxgl.Map({
                container: mapContainerRef.current!, // container ID
                style: 'mapbox://styles/mapbox/streets-v12',
                center: [80.5, 20], //starting position [longitude, latitude]
                zoom: 2, //starting zoom
                projection: 'globe'
            });
        }

        //Remove existing markers before adding new ones
        const markers: mapboxgl.Marker[] = [];

        if (tripDetailContext?.tripDetailInfo?.itinerary) {

            tripDetailContext?.tripDetailInfo?.itinerary.forEach((itinerary: Itinerary) => {
                itinerary.activities.forEach((activity: Activity) => {
                    if (activity?.geo_coordinates?.longitude != null && activity?.geo_coordinates?.latitude != null) {

                        const marker = new mapboxgl.Marker({ color: 'red' })
                            .setLngLat([Number(activity.geo_coordinates.longitude), Number(activity.geo_coordinates.latitude)])
                            .setPopup(
                                new mapboxgl.Popup({ offset: 25 }).setText(activity.place_name)
                            )
                            .addTo(mapRef.current!);
                            markers.push(marker);
//@ts-ignore
                            const coordinates = [activity?.geo_coordinates?.longitude, activity?.geo_coordinates?.latitude] as [number, number];
                            mapRef.current!.flyTo({center: coordinates, zoom: 10, essential: true})
                    }
                })
            })
        }
        return () => {
            markers.forEach(marker => marker.remove())
        }

    }, [tripDetailContext?.tripDetailInfo])

    return (
        <div>
            <div ref={mapContainerRef}
                style={{
                    width: '95%',
                    height: '85vh',
                    borderRadius: 20,
                }}>
            </div>
        </div>
    )
}

export default GlobalMap