import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// get latest recs
export const getLatest = query({
  args: {
    limit: v.optional(v.number()),
  },
  handler: async (ctx: any, args: { limit?: number }) => {
    const limit = args.limit ?? 50;
    const results = await ctx.db
      .query("recommendations")
      .withIndex("by_createdAt")
      .order("desc")
      .take(limit);
    return results;
  },
});

// filter by genre
export const getByGenre = query({
  args: {
    genre: v.string(),
    limit: v.optional(v.number()),
  },
  handler: async (ctx: any, args: { genre: string; limit?: number }) => {
    const limit = args.limit ?? 50;
    const results = await ctx.db
      .query("recommendations")
      .withIndex("by_genre", (q: any) => q.eq("genre", args.genre))
      .order("desc")
      .take(limit);
    return results;
  },
});

// staff picks only
export const getStaffPicks = query({
  args: {
    limit: v.optional(v.number()),
  },
  handler: async (ctx: any, args: { limit?: number }) => {
    const limit = args.limit ?? 20;
    return await ctx.db
      .query("recommendations")
      .withIndex("by_staffPick", (q: any) => q.eq("staffPick", true))
      .order("desc")
      .take(limit);
  },
});

// get user's recommendations
export const getByUser = query({
  args: {
    userId: v.string(),
    limit: v.optional(v.number()),
  },
  handler: async (ctx: any, args: { userId: string; limit?: number }) => {
    const limit = args.limit ?? 50;
    const results = await ctx.db
      .query("recommendations")
      .withIndex("by_createdBy", (q: any) => q.eq("createdBy", args.userId))
      .order("desc")
      .take(limit);
    return results;
  },
});

// re-export mutations
export { create, remove, toggleStaffPick } from "./recommendations.mutations";
