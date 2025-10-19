import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  distro: defineTable({
    name: v.string(),
    description: v.string(),
    currentVersion: v.string(),
    targetVersion: v.string(),

    type: v.union(v.literal("modded_os"), v.literal("oss")),
    tier: v.union(v.literal("lts"), v.literal("latest"), v.literal("migration")),
    desktopEnvironment: v.optional(v.string()),

    baseBountyAmount: v.number(),
    currency: v.string(),
    currentBountyAmount: v.number(),
    upvoteMultiplier: v.number(),

    status: v.union(
      v.literal("open"),
      v.literal("in_progress"),
      v.literal("completed"),
      v.literal("claimed")
    ),
    priority: v.union(
      v.literal("critical"),
      v.literal("high"),
      v.literal("medium"),
      v.literal("low")
    ),

    estimatedImpact: v.optional(v.string()),

    upvoteCount: v.number(),
    claimedBy: v.optional(v.string()),
    claimedAt: v.optional(v.number()),
  })
    .index("status", ["status"])
    .index("priority", ["priority"])
    .index("type", ["type"])
    .index("tier", ["tier"])
    .index("upvoteCount", ["upvoteCount"])
    .index("currentBountyAmount", ["currentBountyAmount"]),

  upvote: defineTable({
    userId: v.string(),
    distroId: v.id("distro"),
  })
    .index("userId", ["userId"])
    .index("distroId", ["distroId"])
    .index("userIdAndDistroId", ["userId", "distroId"]),

  comment: defineTable({
    userId: v.string(),
    userName: v.optional(v.string()),
    distroId: v.id("distro"),
    text: v.string(),
  })
    .index("userId", ["userId"])
    .index("distroId", ["distroId"]),

  submission: defineTable({
    distroId: v.id("distro"),
    userId: v.string(),
    userName: v.string(),
    userEmail: v.string(),

    prUrl: v.optional(v.string()),
    repoUrl: v.optional(v.string()),

    installationGuideUrl: v.string(),
    technicalBreakdownUrl: v.string(),
    knownIssuesUrl: v.string(),
    maintenanceGuideUrl: v.string(),

    status: v.union(
      v.literal("pending"),
      v.literal("under_review"),
      v.literal("approved"),
      v.literal("rejected"),
      v.literal("paid")
    ),

    submittedAt: v.number(),
    reviewedAt: v.optional(v.number()),
    approvedAt: v.optional(v.number()),
    paidAt: v.optional(v.number()),

    reviewNotes: v.optional(v.string()),
  })
    .index("userId", ["userId"])
    .index("distroId", ["distroId"])
    .index("status", ["status"])
    .index("submittedAt", ["submittedAt"]),
})
