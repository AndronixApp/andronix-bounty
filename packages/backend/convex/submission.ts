import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { Effect, Data } from "effect";

export class UnauthorizedError extends Data.TaggedError("Unauthorized")<{}> {}

export class DistroNotFoundError extends Data.TaggedError(
  "DistroNotFound"
)<{}> {}

export class SubmissionError extends Data.TaggedError("SubmissionError")<{
  reason: string;
}> {}

export class InvalidSubmissionError extends Data.TaggedError(
  "InvalidSubmission"
)<{
  reason: string;
}> {}

export const createSubmission = mutation({
  args: {
    distroId: v.id("distro"),
    prUrl: v.optional(v.string()),
    repoUrl: v.optional(v.string()),
    installationGuideUrl: v.string(),
    technicalBreakdownUrl: v.string(),
    knownIssuesUrl: v.string(),
    maintenanceGuideUrl: v.string(),
  },
  handler: async (ctx, args) => {
    return Effect.runPromise(
      Effect.gen(function* () {
        const identity = yield* Effect.tryPromise(() =>
          ctx.auth.getUserIdentity()
        );
        if (!identity) {
          return yield* Effect.fail(new UnauthorizedError());
        }

        const userId = identity.subject;
        const userEmail = identity.email || "";
        const userName = identity.name || identity.email || "Anonymous";

        const distro = yield* Effect.tryPromise(() => ctx.db.get(args.distroId));
        if (!distro) {
          return yield* Effect.fail(new DistroNotFoundError());
        }

        if (distro.type === "modded_os" && !args.repoUrl) {
          return yield* Effect.fail(
            new InvalidSubmissionError({
              reason: "Repository URL is required for modded OS distros",
            })
          );
        }

        if (distro.type === "oss" && !args.prUrl) {
          return yield* Effect.fail(
            new InvalidSubmissionError({
              reason: "Pull Request URL is required for open source distros",
            })
          );
        }

        if (!args.prUrl && !args.repoUrl) {
          return yield* Effect.fail(
            new InvalidSubmissionError({
              reason:
                "Either Pull Request URL or Repository URL must be provided",
            })
          );
        }

        const submissionId = yield* Effect.tryPromise(() =>
          ctx.db.insert("submission", {
            distroId: args.distroId,
            userId,
            userName,
            userEmail,
            prUrl: args.prUrl,
            repoUrl: args.repoUrl,
            installationGuideUrl: args.installationGuideUrl,
            technicalBreakdownUrl: args.technicalBreakdownUrl,
            knownIssuesUrl: args.knownIssuesUrl,
            maintenanceGuideUrl: args.maintenanceGuideUrl,
            status: "pending",
            submittedAt: Date.now(),
          })
        );

        return {
          success: true,
          submissionId,
          message: "Submission created successfully",
        };
      }).pipe(
        Effect.catchAll((error) => {
          return Effect.fail(error);
        })
      )
    );
  },
});

export const updateSubmissionStatus = mutation({
  args: {
    submissionId: v.id("submission"),
    status: v.union(
      v.literal("pending"),
      v.literal("under_review"),
      v.literal("approved"),
      v.literal("rejected"),
      v.literal("paid")
    ),
    reviewNotes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    return Effect.runPromise(
      Effect.gen(function* () {
        const identity = yield* Effect.tryPromise(() =>
          ctx.auth.getUserIdentity()
        );
        if (!identity) {
          return yield* Effect.fail(new UnauthorizedError());
        }

        const submission = yield* Effect.tryPromise(() =>
          ctx.db.get(args.submissionId)
        );
        if (!submission) {
          return yield* Effect.fail(
            new SubmissionError({
              reason: "Submission not found",
            })
          );
        }

        const updateData: any = {
          status: args.status,
        };

        if (args.status === "under_review" && !submission.reviewedAt) {
          updateData.reviewedAt = Date.now();
        }

        if (
          (args.status === "approved" || args.status === "paid") &&
          !submission.approvedAt
        ) {
          updateData.approvedAt = Date.now();
        }

        if (args.status === "paid" && !submission.paidAt) {
          updateData.paidAt = Date.now();
        }

        if (args.reviewNotes) {
          updateData.reviewNotes = args.reviewNotes;
        }

        yield* Effect.tryPromise(() =>
          ctx.db.patch(args.submissionId, updateData)
        );

        return {
          success: true,
          message: `Submission status updated to ${args.status}`,
        };
      }).pipe(
        Effect.catchAll((error) => {
          return Effect.fail(error);
        })
      )
    );
  },
});

export const getSubmissionsByUser = query({
  args: {},
  handler: async (ctx) => {
    return Effect.runPromise(
      Effect.gen(function* () {
        const identity = yield* Effect.tryPromise(() =>
          ctx.auth.getUserIdentity()
        );
        if (!identity) {
          return yield* Effect.fail(new UnauthorizedError());
        }

        const userId = identity.subject;

        const submissions = yield* Effect.tryPromise(() =>
          ctx.db
            .query("submission")
            .withIndex("userId", (q) => q.eq("userId", userId))
            .collect()
        );

        const enrichedSubmissions = yield* Effect.all(
          submissions.map((submission) =>
            Effect.gen(function* () {
              const distro = yield* Effect.tryPromise(() =>
                ctx.db.get(submission.distroId)
              );
              return {
                ...submission,
                distro,
              };
            })
          )
        );

        return enrichedSubmissions.sort(
          (a, b) => b.submittedAt - a.submittedAt
        );
      }).pipe(
        Effect.catchAll((error) => {
          return Effect.fail(error);
        })
      )
    );
  },
});

export const getSubmissionsByDistro = query({
  args: { distroId: v.id("distro") },
  handler: async (ctx, args) => {
    return Effect.runPromise(
      Effect.gen(function* () {
        const submissions = yield* Effect.tryPromise(() =>
          ctx.db
            .query("submission")
            .withIndex("distroId", (q) => q.eq("distroId", args.distroId))
            .collect()
        );

        return submissions.sort((a, b) => b.submittedAt - a.submittedAt);
      }).pipe(
        Effect.catchAll((error) => {
          return Effect.fail(error);
        })
      )
    );
  },
});

export const getAllSubmissions = query({
  args: {
    limit: v.optional(v.number()),
    offset: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    return Effect.runPromise(
      Effect.gen(function* () {
        const limit = args.limit || 50;
        const offset = args.offset || 0;

        const submissions = yield* Effect.tryPromise(() =>
          ctx.db
            .query("submission")
            .order("desc")
            .collect()
        );

        const enrichedSubmissions = yield* Effect.all(
          submissions
            .slice(offset, offset + limit)
            .map((submission) =>
              Effect.gen(function* () {
                const distro = yield* Effect.tryPromise(() =>
                  ctx.db.get(submission.distroId)
                );
                return {
                  ...submission,
                  distro,
                };
              })
            )
        );

        return {
          submissions: enrichedSubmissions,
          total: submissions.length,
          limit,
          offset,
        };
      }).pipe(
        Effect.catchAll((error) => {
          return Effect.fail(error);
        })
      )
    );
  },
});

export const getSubmissionById = query({
  args: { submissionId: v.id("submission") },
  handler: async (ctx, args) => {
    return Effect.runPromise(
      Effect.gen(function* () {
        const submission = yield* Effect.tryPromise(() =>
          ctx.db.get(args.submissionId)
        );

        if (!submission) {
          return yield* Effect.fail(
            new SubmissionError({
              reason: "Submission not found",
            })
          );
        }

        const distro = yield* Effect.tryPromise(() =>
          ctx.db.get(submission.distroId)
        );

        return {
          ...submission,
          distro,
        };
      }).pipe(
        Effect.catchAll((error) => {
          return Effect.fail(error);
        })
      )
    );
  },
});
