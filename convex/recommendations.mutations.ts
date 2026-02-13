import { mutation } from "./_generated/server";
import { v } from "convex/values";

// create recommendation
export const create = mutation({
  args: {
    title: v.string(),
    genre: v.string(),
    link: v.string(),
    blurb: v.string(),
  },
  handler: async (
    ctx: any,
    args: { title: string; genre: string; link: string; blurb: string },
  ) => {
    console.log("Auth context available:", !!ctx.auth);

    const identity = await ctx.auth.getUserIdentity();
    console.log("identity", identity);

    if (!identity) {
      console.error("Identity is null - token validation failed");
      console.error("Check CLERK_JWT_ISSUER_DOMAIN in Convex Dashboard");
      console.error("Expected issuer: https://cute-wren-25.clerk.accounts.dev");
      throw new Error("Not authenticated");
    }

    const recId = await ctx.db.insert("recommendations", {
      title: args.title,
      genre: args.genre,
      link: args.link,
      blurb: args.blurb,
      createdBy: identity.subject,
      createdAt: Date.now(),
      staffPick: false,
    });

    return recId;
  },
});

// TODO: delete mutation - need to check if user is admin or creator
export const remove = mutation({
  args: {
    id: v.id("recommendations"),
  },
  handler: async (ctx: any, args: { id: string }) => {
    // TODO: add auth check and delete logic
    throw new Error(
      "Not implemented - TODO: Implement recommendation deletion",
    );
  },
});

// TODO: toggle staff pick - admin only
export const toggleStaffPick = mutation({
  args: {
    id: v.id("recommendations"),
  },
  handler: async (ctx: any, args: { id: string }) => {
    // TODO: check admin role and toggle
    throw new Error("Not implemented - TODO: Implement staff pick toggle");
  },
});
