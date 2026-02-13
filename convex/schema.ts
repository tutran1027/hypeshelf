import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  recommendations: defineTable({
    title: v.string(),
    genre: v.string(),
    link: v.string(),
    blurb: v.string(),
    createdBy: v.string(), // clerk user id
    createdAt: v.number(),
    staffPick: v.boolean(),
  })
    .index("by_createdAt", ["createdAt"])
    .index("by_genre", ["genre"])
    .index("by_staffPick", ["staffPick"])
    .index("by_createdBy", ["createdBy"]),
});
