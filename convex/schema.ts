import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  blocks: defineTable({
    ux: v.number(),
    uy: v.number(),
    uw: v.number(),
    uh: v.number(),
    color: v.string(),
  }),
});
