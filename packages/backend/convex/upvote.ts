import { mutation } from "./_generated/server";
import { v } from "convex/values";
import { Effect, Data } from "effect";

export class UnauthorizedError extends Data.TaggedError("Unauthorized")<{}> {}
export class DistroNotFoundError extends Data.TaggedError(
  "DistroNotFound"
)<{}> {}
export class UpvoteError extends Data.TaggedError("UpvoteError")<{
  reason: string;
}> {}

export const toggleUpvoteDistro = mutation({
  args: { distroId: v.id("distro") },
  handler: async (ctx, { distroId }) => {
    return Effect.runPromise(
      Effect.gen(function* () {
        const identity = yield* Effect.tryPromise(() =>
          ctx.auth.getUserIdentity()
        );
        if (!identity) {
          return yield* Effect.fail(new UnauthorizedError());
        }
        const distro = yield* Effect.tryPromise(() => ctx.db.get(distroId));

        const userId = identity.subject;

        if (!distro) {
          return yield* Effect.fail(new DistroNotFoundError());
        }

        const upvote = yield* Effect.tryPromise(() =>
          ctx.db
            .query("upvote")
            .withIndex("userIdAndDistroId", (q) =>
              q.eq("userId", userId).eq("distroId", distro._id)
            )
            .first()
        );
        if (upvote) {
          const deleteUpvote = Effect.tryPromise({
            try: () => ctx.db.delete(upvote._id),
            catch: (error) =>
              new UpvoteError({
                reason:
                  error instanceof Error
                    ? error.message
                    : "Something went wrong while deleting upvote",
              }),
          });
          const decrementCount = Effect.tryPromise({
            try: () =>
              ctx.db.patch(distro._id, { upvoteCount: distro.upvoteCount - 1 }),
            catch: (error) =>
              new UpvoteError({
                reason:
                  error instanceof Error
                    ? error.message
                    : "Something went wrong while decrementing upvote count",
              }),
          });
          const decrementBounty = Effect.tryPromise({
            try: () => {
              return ctx.db.patch(distro._id, {
                currentBountyAmount: distro.currentBountyAmount - (distro.upvoteMultiplier * (distro.upvoteCount)),
              });
            },
            catch: (error) =>
              new UpvoteError({
                reason:
                  error instanceof Error
                    ? error.message
                    : "Something went wrong while decrementing bounty",
              }),
          });
          yield* Effect.all([decrementCount, deleteUpvote, decrementBounty]);
          return
        }

        const upvoteInsert = Effect.tryPromise({
          try: () => {
            return ctx.db.insert("upvote", { distroId: distro._id, userId });
          },
          catch: (error) =>
            new UpvoteError({
              reason:
                error instanceof Error
                  ? error.message
                  : "Something went wrong while inserting upvote",
            }),
        });
        const upvoteCountIncrement = Effect.tryPromise({
          try: () => {
            return ctx.db.patch(distro._id, {
              upvoteCount: distro.upvoteCount + 1,
            });
          },
          catch: (error) =>
            new UpvoteError({
              reason:
                error instanceof Error
                  ? error.message
                  : "Something went wrong while incrementing upvote count",
            }),
        });
        const multiplyBounty = Effect.tryPromise({
          try: () => {
            return ctx.db.patch(distro._id, {
              currentBountyAmount: distro.baseBountyAmount + ((distro.upvoteCount +1) * distro.upvoteMultiplier),
            })
          },
          catch: (error) => {
            return Effect.fail(error);
          }
        })
        yield* Effect.all([upvoteInsert, upvoteCountIncrement, multiplyBounty], {
          concurrency: "unbounded",
        });
      }).pipe(
        Effect.catchAll((error) => {
          return Effect.fail(error);
        })
      )
    );
  },
});
