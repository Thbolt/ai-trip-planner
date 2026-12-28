// "use client"
// import React, { useState } from "react";
// import { Textarea } from "@/components/ui/textarea";
// import { Button } from "@/components/ui/button";
// import { Loader, Send } from "lucide-react";
// import axios from "axios";
// import { Mate_SC } from "next/font/google";
// import EmptyBoxState from "./EmptyBoxState";
// import GroupSizeUI from "./GroupSizeUI";
// import BudgetUI from "./Budget_UI";
// import FinalUI from "./FinalUI";
// import SelectDaysUI from "./SelectDays_UI";



// type Message = {
//     role: string,
//     content: string,
//     ui?: string,
// }

// function Chatbox() {

//     const [messages, setMessages] = useState<Message[]>([]);
//     const [userInput, setUserInput] = useState<string>();
//     const [loading, setLoading] = useState(false);

//     const onSend = async () => {
//         if (!userInput?.trim()) return;

//         setUserInput('');
//         setLoading(true);

//         const newMsg: Message = {
//             role: 'user',
//             content: userInput,
//         }

//         const updatedMessages = [...messages, newMsg];

//         setMessages(updatedMessages);

//         try {
//             console.log("Sending request...");
//             const result = await axios.post('/api/aimodel', {
//                 messages: updatedMessages
//             });


//             //Access the generated response
//             const aiResponse = result.data.resp || result.data[""];
//             const uiComponent = result.data.ui;
//             console.log("Response: ", aiResponse);
//             console.log("UI Component: ", uiComponent);


//             setMessages((prev: Message[]) => [...prev, {
//                 role: 'assistant',
//                 content: result.data.resp,
//                 ui: result?.data?.ui,
//             }]);

//             console.log("AI response: ", result.data)

//         } catch (error: any) {
//             if (axios.isAxiosError(error)) {
//                 console.log("Axios message:", error.message);
//                 console.log("Server response: ", error.response?.data);
//                 console.log("Status code: ", error.response?.status);
//             }
//             if (error.response?.status === 429) {
//                 console.error("OpenRouter rate limit:", error.response.data);

//                 alert("AI model is temporarily busy. Please try again in a few seconds.");
//             } else {
//                 console.log("Unexpected error: ", error);
//             }
//         }
//         setLoading(false);
//     }

//     const RenderGenerativeUI = (ui: string) => {
//         if (ui == 'budget') {
//             //Budget ui component
//             return (<BudgetUI onSelectedOption={(v: string) => { setUserInput(v); onSend() }} />);
//         } else if (ui == 'groupSize') {
//             //Group size ui component
//             return (<GroupSizeUI onSelectedOption={(v: string) => { setUserInput(v); onSend() }} />);
//         } else if (ui == 'tripDuration') {
//             return (<SelectDaysUI onSelectedOption={(v: string) => { setUserInput(v); onSend() }} />);
//         } else if (ui == 'final') {
//             return (<FinalUI onSelectedOption={(v: string) => { setUserInput(v); onSend() }} />);
//         }
//         return null;
//     }

//     return (
//         <div className="h-[79vh] flex flex-col">
//             {/* Display messages */}

//             {
//                 messages?.length == 0 && <EmptyBoxState onSelectOption={(v: string) => { setUserInput(v); onSend() }} />
//             }

//             <section className="flex-1 overflow-y-auto p-4">
//                 {messages.map((msg: Message, index) => (
//                     msg.role == 'user'
//                         ?
//                         <div className="flex justify-end mt-2" key={index}>
//                             <div className="max-w-lg bg-primary/70 px-4 py-2 rounded-lg">
//                                 {msg.content}
//                             </div>
//                         </div>
//                         :
//                         <div className="flex justify-start mt-2" key={index}>
//                             <div className="max-w-lg bg-gray-100 black px-4 py-2 rounded-lg">
//                                 {msg.content}
//                                 {RenderGenerativeUI(msg.ui ?? '')}
//                             </div>
//                         </div>
//                 ))}

//                 {loading &&
//                     <div className="flex justify-start mt-2">
//                         <div className="max-w-lg bg-gray-100 black px-4 py-2 rounded-lg">
//                             <Loader className='animate-spin' />
//                         </div>
//                     </div>
//                 }

//             </section>

//             {/* user input */}
//             <section>
//                 <div className="p-4 relative hover:scale-102 focus:scale-102 transition-all">
//                     <Textarea placeholder="Start typing here..."
//                         className="w-full h-28 bg-transparent border-line focus-visible:ring-0 transition-all shadow-none"
//                         onChange={(event) => setUserInput(event.target.value)}
//                         value={userInput}
//                     />
//                     <Button size={'icon'} className={'absolute bottom-6 right-6 hover:scale-110'} onClick={() => onSend()}>
//                         <Send className="h-4 w-4" />
//                     </Button>
//                 </div>
//             </section>
//         </div>
//     )
// }

// export default Chatbox


"use client";

import React, { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Loader, Send } from "lucide-react";
import axios from "axios";
import { v4 as uuidv4 } from 'uuid';

import EmptyBoxState from "./EmptyBoxState";
import GroupSizeUI from "./GroupSizeUI";
import BudgetUI from "./Budget_UI";
import FinalUI from "./FinalUI";
import SelectDaysUI from "./SelectDays_UI";
import TripResultUI from "./TripResultUI";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useTripDetail, useUserDetail } from "@/app/Provider";
import { StringToBoolean } from "class-variance-authority/types";

type Message = {
    role: "user" | "assistant";
    content: string;
    ui?: string;
    trip?: any;
};

export type TripInfo = {
    budget: string;
    destination: string;
    duration: string;
    group_size: string;
    origin: string;
    hotels: Hotel[];
    itinerary: Itinerary[];
}

export type Hotel = {
    hotel_name: string;
    hotel_address: string;
    price_per_night: string;
    hotel_image_url: string;
    geo_coordinates: {
        latitude: string;
        longitude: string;
    };
    rating: number;
    description: string;
};

export type Activity = {
    place_name: string;
    place_details: string;
    place_image_url: string;
    geo_coordinates: {
        latitude: string;
        longitude: string;
    };
    place_address: string;
    ticket_pricing: string;
    time_to_travel_to_each_location: string;
    best_time_to_visit: string;
}

export type Itinerary = {
    day: number;
    day_plan: string;
    best_time_to_visit_day: string;
    activities: Activity[];
}

function Chatbox() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [userInput, setUserInput] = useState("");
    const [loading, setLoading] = useState(false);
    const SaveTripDetail = useMutation(api.tripDetail.CreateTripDetail);
    const { userDetail, setUserDetail } = useUserDetail();
    //@ts-ignore
    const {tripDetailInfo, setTripDetailInfo} = useTripDetail();
    const [tripDetail, setTripDetail] = useState<TripInfo>();

    const onSend = async (
        input?: string | number,
        finalSubmission = false
    ) => {
        const messageToSend = String(input ?? userInput).trim();

        if (!messageToSend || loading) return;

        setUserInput("");
        setLoading(true);

        const newMsg: Message = {
            role: "user",
            content: messageToSend,
        };

        const updatedMessages = [...messages, newMsg];

        setMessages(updatedMessages);

        try {
            const result = await axios.post("/api/aimodel", {
                messages: updatedMessages,
                isFinal: finalSubmission,
            });

            const data = result.data;

            console.log("API Response:", data);

            // Handle both normal responses and final trip responses.
            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content: data?.resp ?? "Response received.",
                    ui: data?.ui ?? "",
                    trip: data?.trip,
                },
            ]);

            //save trip details once generated
            if (finalSubmission) {
                setTripDetail(result?.data?.trip);
                setTripDetailInfo(result?.data?.trip)
                const trip_id = uuidv4();
                await SaveTripDetail({
                    tripDetail: data?.trip,
                    tripId: trip_id,
                    uid: userDetail?._id,
                });
            }

        } catch (error: unknown) {
            console.error("Chat API error:", error);

            let errorMessage =
                "Sorry, something went wrong. Please try again.";

            if (axios.isAxiosError(error)) {
                console.error("Server response:", error.response?.data);

                if (error.response?.status === 429) {
                    errorMessage =
                        "AI model is temporarily busy. Please try again shortly.";
                }
            }

            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content: errorMessage,
                },
            ]);

        } finally {
            setLoading(false);
        }
    };

    // Render generative UI
    const RenderGenerativeUI = (ui: string) => {

        const handleSelection = (
            value: string | number
        ) => {
            onSend(value, false);
        };

        switch (ui) {
            case "budget":
                return (
                    <BudgetUI
                        onSelectedOption={handleSelection}
                    />
                );

            case "groupSize":
                return (
                    <GroupSizeUI
                        onSelectedOption={handleSelection}
                    />
                );

            case "tripDuration":
                return (
                    <SelectDaysUI
                        onSelectedOption={handleSelection}
                    />
                );

            case "final":
                return (
                    <FinalUI
                        onViewTrip={() =>
                            onSend("Generate my trip", true)
                        }
                        loading={loading}
                    />
                );

            default:
                return null;
        }
    };

    return (
        <div className="h-[79vh] flex flex-col bg-primary/3 rounded-2xl pl-4 pr-4">

            {/* Empty chat state */}
            {messages.length === 0 && (
                <EmptyBoxState
                    onSelectOption={(value: string) => onSend(value)}
                />
            )}

            {/* Chat messages */}
            <section className="flex-1 overflow-y-auto p-4">

                {messages.map((msg, index) => (
                    msg.role === "user" ? (
                        <div
                            key={index}
                            className="flex justify-end mt-2"
                        >
                            <div className="max-w-lg bg-primary/70 px-4 py-2 rounded-lg">
                                {msg.content}
                            </div>
                        </div>
                    ) : (
                        <div
                            key={index}
                            className="flex justify-start mt-2"
                        >
                            <div className="max-w-lg bg-gray-100 px-4 py-2 rounded-lg">
                                {msg.content}

                                {msg.ui === "tripResult" && msg.trip ? (
                                    <TripResultUI trip={msg.trip} />
                                ) : (
                                    msg.ui && RenderGenerativeUI(msg.ui)
                                )}
                            </div>
                        </div>
                    )
                ))}

                {/* Loading indicator */}
                {loading && (
                    <div className="flex justify-start mt-2">
                        <div className="max-w-lg bg-gray-100 px-4 py-2 rounded-lg">
                            <Loader className="animate-spin" />
                        </div>
                    </div>
                )}

            </section>

            <section>
            {/* User input */}
                <div className="p-4 relative">

                    <Textarea
                        placeholder="Start typing here..."
                        className="w-full h-28 bg-transparent border-line focus-visible:ring-0 transition-all shadow-none"
                        onChange={(event) =>
                            setUserInput(event.target.value)
                        }
                        value={userInput}
                        disabled={loading}
                    />

                    <Button
                        size="icon"
                        className="absolute bottom-6 right-6"
                        onClick={() => onSend()}
                        disabled={loading || !userInput.trim()}
                    >
                        {loading ? (
                            <Loader className="h-4 w-4 animate-spin" />
                        ) : (
                            <Send className="h-4 w-4" />
                        )}
                    </Button>

                </div>
            </section>

        </div>
    );
}

export default Chatbox;