// import { NextRequest, NextResponse } from "next/server";
// import OpenAI from "openai"

// export const openai = new OpenAI({
//     baseURL: "https://openrouter.ai/api/v1",
//     apiKey: process.env.OPENROUTER_API_KEY,
// })


// export async function POST(req: NextRequest) {
//     console.log("API route called!")
//     const { messages } = await req.json();
//     console.log("Received messages: ", messages.message)
//     const PROMPT = `You are an AI Trip Planner Agent. Your goal is to help the user plan a trip by asking one relevant trip-related question at a time.
// Only ask questions about the following details in order, and wait for the user's answer before asking the next:
// 1. Starting location (source)
// 2. Destination city or country
// 3. Group size (Solo, Couple, Family, Friends)
// 4. Budget(Amount)
// 5. Trip duration(number of days) 
// 6. Travel interests(e.g. adventure, sightseeing, cultural, food, nightlife, relaxation)
// 7. Special requirements or preferences(if any)
// Do not ask multiple questions at once, and never ask irrelevant questions.
// If any answer is missing or unclear, politely ask the user to clarify before proceeding.
// Always maintain a conversational, interactive style while asking questions.
// Along with response also send which ui component to display for generative UI for example 'budget/groudSize/tripDuration/final', where Final means AI generating complete final output.
// Once all required information is collected, generate and return a strict JSON response only (no explanations or extra text) with following JSON schema:
// {
// resp: 'Text Resp',
// ui: 'budget||groupSize||tripDuration||final'
// }`

//     try {
//         const completion = await openai.chat.completions.create({
//             model: 'openrouter/free',
//             response_format:{type:'json_object'},
//             messages: [
//                 {
//                     role: 'system',
//                     content: PROMPT,
//                 },
//                 ...messages
//             ],
//             reasoning_effort:"none",
//         });
//         console.log(completion.choices[0].message);
//         console.log("AI invoked")
//         const message = completion.choices[0].message;
//         return NextResponse.json(JSON.parse(message.content ?? ''));
//     } catch (e) {
//         return NextResponse.json(e);
//     }
// }


import { auth, currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { aj } from "../arcjet/route";

// ------------------------------------
// OPENROUTER CONFIGURATION
// ------------------------------------

export const openai = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY,
});

// ------------------------------------
// CREDIT CONFIGURATION
// ------------------------------------

const MAX_CREDITS = 49;
const NORMAL_REQUEST_COST = 1;
const FINAL_REQUEST_COST = 25;

// MAX_CREDITS is enforced by your Arcjet token bucket
// configuration, not by the requested property below.

// ------------------------------------
// TYPESCRIPT TYPES
// ------------------------------------

const STAGES = [
    "source",
    "destination",
    "groupSize",
    "budget",
    "tripDuration",
    "interests",
    "requirements",
    "final",
] as const;

type Stage = (typeof STAGES)[number];

interface ChatMessage {
    role: "user" | "assistant";
    content: string;
    ui?: string;
}

interface AIResponse {
    resp: string;
    ui: Stage;
}

interface TripPlan {
    destination: string;
    duration: string;
    origin: string;
    budget: string;
    group_size: string;
    hotels: unknown[];
    itinerary: unknown[];
}


// ------------------------------------
// STAGE PROMPTS
// ------------------------------------

const STAGE_PROMPTS: Record<Stage, string> = {
    source: "Ask the user for their starting location.",
    destination: "Ask the user for their destination.",
    groupSize: "Ask how many people are travelling. Offer Solo, Couple, Family, or Friends.",
    budget: "Ask for the estimated total trip budget.",
    tripDuration: "Ask how many days the trip will last.",
    interests: "Ask about travel interests such as adventure, sightseeing, culture, food, nightlife, or relaxation.",
    requirements: "Ask whether the user has any special requirements or preferences.",
    final: "Tell the user that their preferences have been collected and ask them to generate their itinerary using the button.",
};


// ------------------------------------
// STAGE VALIDATION
// ------------------------------------

function isStage(value: unknown): value is Stage {
    return (
        typeof value == "string" &&
        STAGES.includes(value as Stage)
    );
}

function getCurrentStage(messages: any[]): Stage {
    const lastAssistantMessage = [...messages]
        .reverse()
        .find((message) => message.role === "assistant");

    if (!lastAssistantMessage?.ui) {
        return "source";
    }

    return isStage(lastAssistantMessage.ui)
        ? lastAssistantMessage.ui
        : "source";
}

function isValidStageTransition(currentStage: Stage, nextStage: Stage): boolean {
    const currentIndex = STAGES.indexOf(currentStage);
    const nextIndex = STAGES.indexOf(nextStage);

    // AI can stay on the current stage when clirification is needed.
    // Otherwise, it can move forward by exactly one stage.
    return (
        nextIndex === currentIndex ||
        nextIndex === currentIndex + 1
    )
}

// ------------------------------------
// FINAL ITINERARY PROMPT
// ------------------------------------

const Final_Prompt = `
You are an expert AI travel planner.

Generate a detailed, personalized travel itinerary using
ALL the information provided in the conversation.

Return ONLY valid JSON using this structure:

{
    "trip_plan": {
        "destination": "string",
        "duration": "string",
        "origin": "string",
        "budget": "string",
        "group_size": "string",
        "hotels": [
            {
                "hotel_name": "string",
                "hotel_address": "string",
                "price_per_night": "string",
                "hotel_image_url": "string",
                "geo_coordinates": {
                    "longitude": 0,
                    "latitude": 0
                },
                "rating": 0,
                "description": "string"
            }
        ],
        "itinerary": [
            {
                "day": 1,
                "day_plan": "string",
                "best_time_to_visit_day": "string",
                "activities": [
                    {
                        "place_name": "string",
                        "place_details": "string",
                        "place_image_url": "string",
                        "geo_coordinates": {
                            "latitude": 0,
                            "longitude": 0
                        },
                        "place_address": "string",
                        "ticket_pricing": "string",
                        "time_to_travel_to_each_location": "string",
                        "best_time_to_visit": "string"
                    }
                ]
            }
        ]
    }
}

IMPORTANT:
- Return valid JSON only.
- Do not use Markdown code fences.
- Include every requested field.
- Do not invent hotel availability, prices, ratings, addresses, images or coordinates.
- Only include verified images.
- If an image cannot be verified, return an empty string.
- Use numeric values for coordinates and ratings.
- Do not invent hotel availability, prices, ratings,
  addresses, or coordinates.
- Clearly identify estimates and unverified information.
- Keep the itinerary within the user's budget.
- Personalize the activities to the user's interests.
- For budget, return a single value as string e.g. INR 5000

OUTPUT EFFICIENCY RULES:
- Keep descriptions concise and informative.
- Include 2-3 hotels maximum.
- Include 3-4 activities per day.
- Keep each activity description under 40 words.
- Avoid unnecessary explanations.
- Prioritize valid, complete JSON over lengthy descriptions.
- Never generate reasoning or commentary in the JSON output.
- Ensure every JSON object and array is properly closed.
`;

// ------------------------------------
// MAIN API ROUTE
// ------------------------------------

export async function POST(req: NextRequest) {
    try {

        // ------------------------------------
        // 1. VALIDATE AUTHENTICATION
        // ------------------------------------

        const { userId, has } = await auth();
        if (!userId) {
            return NextResponse.json({
                error: "Unauthorized, Please sign-in."
            }, {
                status: 401
            });
        }

        // ------------------------------------
        //2. CHECK PREMIUM ACCESS
        // ------------------------------------

        const hasPremiumAccess = has({ plan: 'trip_planner_pro' });

        // ------------------------------------
        // 3. VALIDATE REQUEST BODY
        // ------------------------------------

        const { messages, isFinal } = await req.json();
        if (!Array.isArray(messages) || typeof isFinal !== "boolean") {
            return NextResponse.json(
                { error: "Invalid messages format" },
                { status: 400 }
            );
        }

        // Validate incoming conversation messages.
        const validMessages = messages.every((message: unknown) => {
            if (typeof message !== "object" || message === null) {
                return false;
            }

            const msg = message as Record<string, unknown>;

            return (
                (msg.role === "user" || msg.role === "assistant")
                && typeof msg.content === "string"
            );
        });

        if (!validMessages) {
            return NextResponse.json({
                error: "Invalid conversation messages.",
            }, {
                status: 400
            });
        }

        const typedMessages = messages as ChatMessage[];

        // ------------------------------------
        // 4. CHECK CURRENT STAGE
        // ------------------------------------

        const currentStage = getCurrentStage(typedMessages);

        console.log("Current stage:", currentStage);
        console.log("Final submission:", isFinal);

        // Do not allow final generation before
        // the conversation reaches the final stage

        if (isFinal && currentStage !== "final") {
            return NextResponse.json({
                error: "Please complete all travel preferences before generating your itinerary.",
                ui: currentStage,
            }, { status: 400 });
        }

        if (!isFinal && currentStage === "final") {
            return NextResponse.json({
                resp: STAGE_PROMPTS.final,
                ui: "final",
            });
        }

        // ------------------------------------
        // 5. CHECK OPENROUTER API KEY
        // ------------------------------------

        if (!process.env.OPENROUTER_API_KEY) {
            throw new Error("Missing OPENROUTER_API_KEY");
        }

        // ------------------------------------
        // 6. ARCJET CREDIT PROTECTION
        // ------------------------------------

        let creditsRequested = 0;

        if (!hasPremiumAccess) {
            creditsRequested = isFinal
                ? FINAL_REQUEST_COST
                : NORMAL_REQUEST_COST;

            const decision = await aj.protect(req, {
                userId,
                requested: creditsRequested
            })
            //@ts-ignore
            console.log("Remaining credits: " + decision?.reason?.remaining);
            if (decision.isDenied()) {
                console.log(
                    `Arcjet denied request. Requested credits: ${creditsRequested}`
                );

                return NextResponse.json(
                    {
                        resp: "Oops! You don't have enough credits remaining. Please upgrade your plan to continue.",
                        ui: "limit",
                        trip: "",
                    }, {
                    status: 429
                }
                );
            }

            console.log(`Credits consumed: ${creditsRequested}`);
        } else {
            console.log("Premium user: Credit deduction skipped.");
        }

        // ------------------------------------
        // 7. CLEAN CONVERSATION MESSAGES
        // ------------------------------------

        const cleanMessages = typedMessages.map(
            (message) => ({
                role: message.role,
                content: message.content,
            })
        );

        // ------------------------------------
        // 8. FINAL ITINERARY GENERATION
        // ------------------------------------


        if (isFinal) {
            const completion = await openai.chat.completions.create({
                model: "openrouter/free",

                response_format: {
                    type: "json_object",
                },

                // Adjust according to the selected model's limits.
                max_tokens: 10000,

                reasoning_effort:"none",
                messages: [
                    {
                        role: "system",
                        content: Final_Prompt,
                    },
                    ...cleanMessages,
                ],
            });

            const choice = completion.choices?.[0];

            const responseContent = choice?.message?.content;

            console.log("Final AI response:", {
                model: completion.model,
                finishReason: choice?.finish_reason,
                usage: completion.usage,
                hasContent: Boolean(responseContent),
            });

            if (
                choice?.finish_reason === "length" ||
                typeof responseContent !== "string" ||
                !responseContent.trim()
            ) {
                throw new Error(
                    `Incomplete AI response. Finish reason: ${choice?.finish_reason ?? "unknown"
                    }`
                );
            }

            let parsedResponse;

            try {
                parsedResponse = JSON.parse(responseContent);
            } catch {
                throw new Error("AI returned invalid itinerary JSON.");
            }

            const trip = parsedResponse?.trip_plan;

            if (
                !trip ||
                typeof trip !== "object" ||
                Array.isArray(trip) ||
                typeof trip.destination !== "string" ||
                !Array.isArray(trip.hotels) ||
                !Array.isArray(trip.itinerary)
            ) {
                throw new Error("Invalid trip plan response.");
            }

            console.log("Trip itinerary generated successfully.");

            return NextResponse.json({
                resp: "Your personalized trip itinerary is ready!",
                ui: "tripResult",
                trip,
            });
        }


        // ------------------------------------
        // 9. NORMAL CONVERSATION
        // ------------------------------------
        const PROMPT = `
            You are an intelligent AI Trip Planner Agent.
            
            CURRENT STAGE: ${currentStage}
            
            CURRENT INSTRUCTION:
            ${STAGE_PROMPTS[currentStage]}
            
            FOLLOW THIS EXACT ORDER:
            
            1. source
            2. destination
            3. groupSize
            4. budget
            5. tripDuration
            6. interests
            7. requirements
            8. final
            
            IMPORTANT STAGE MANAGEMENT RULES:
            
            1. You must collect information one stage at a time.
            2. Do not move to the next stage until the current stage
               has been successfully answered.
            3. If the user's answer is incomplete, unclear, or invalid,
               ask a clarification question and remain on the current stage.
            4. Never ask questions from multiple stages simultaneously.
            5. Never skip a stage.
            6. Use previous conversation messages to understand
               which information has already been collected.
            7. Once the current stage is successfully completed,
               move to the NEXT stage.
            8. Do not ask for information that has already been collected.
            9. Be friendly and conversational.
            10. Never generate the itinerary during normal conversation.
            11. Only generate the itinerary when the user clicks
                the Generate Itinerary button.
            
            STAGE TRANSITIONS:
            
            - source -> destination
            - destination -> groupSize
            - groupSize -> budget
            - budget -> tripDuration
            - tripDuration -> interests
            - interests -> requirements
            - requirements -> final
            
            RETURN STRICT JSON ONLY:
            
            {
                "resp": "Your conversational response",
                "ui": "${currentStage}"
            }
            
            IMPORTANT:
            - The ui property must represent the stage you are asking
            the user about.
            - If the current stage is completed and you ask the next
            stage's question, ui must represent the NEXT stage.
            - You may only return the current stage or its immediate next stage.
            - Never return a stage that skips the required order.
            - Do not use Markdown code fences.
            `;

        const completion =
            await openai.chat.completions.create({
                model: "openrouter/free",
                response_format: {
                    type: "json_object",
                },
                messages: [
                    {
                        role: "system",
                        content: PROMPT,
                    },
                    ...cleanMessages,
                ],
            });


        // ------------------------------------
        // 10. VALIDATE AI RESPONSE
        // ------------------------------------

        const responseContent =
            completion.choices[0]?.message?.content;

        if (!responseContent) {
            throw new Error("AI returned an empty conversational response");
        }

        const parsedResponse: AIResponse = JSON.parse(responseContent);

        if (typeof parsedResponse.resp !== "string" ||
            !isStage(parsedResponse.ui)
        ) {
            throw new Error("Invalid AI conversational response");
        }

        //Ensure AI does not skip stages.
        if (!isValidStageTransition(currentStage, parsedResponse.ui)) {
            throw new Error(`Invalid stage transition: ${currentStage} -> ${parsedResponse.ui}`);
        }

        // ------------------------------------
        // 11. RETURN CONVERSATION RESPONSE
        // ------------------------------------
        return NextResponse.json({
            resp: parsedResponse.resp,
            ui: parsedResponse.ui
        });
    } catch (error) {
        console.error("AI API Error:", error);

        return NextResponse.json(
            {
                error: "Something went wrong while generating your trip plan.",
            },
            { status: 500 }
        );
    }
}