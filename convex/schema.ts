import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    UserTable: defineTable({
        name: v.string(),
        imageUrl: v.string(),
        email: v.string(),
        subscription: v.optional(v.string()),
    }),

    TripDetailTable: defineTable({
        tripID: v.string(),
        tripDetail: v.any(),
        uid: v.id('UserTable'),
    }),

    tripGeneration: defineTable({
        userId: v.string(),
        date: v.string(),
        status: v.union(
            v.literal("pending"),
            v.literal("completed"),
        ),
        reservationToken: v.string(),
        createdAt: v.string(),
        completedAt: v.optional(v.number()),
    })
    .index("by_user_date",["userId", "date"])
    .index("by_user",["userId"]),
})