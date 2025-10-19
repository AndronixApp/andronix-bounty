import { Effect } from "effect";
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { UnauthorizedError } from "./upvote";

const BOUNTIES_DATA: Array<{
  name: string;
  description: string;
  currentVersion: string;
  targetVersion: string;
  type: "modded_os" | "oss";
  tier: "lts" | "latest" | "migration";
  desktopEnvironment: string;
  baseBountyAmount: number;
  currency: string;
  upvoteMultiplier: number;
  status: "open" | "in_progress" | "completed" | "claimed";
  priority: "critical" | "high" | "medium" | "low";
  estimatedImpact: string;
}> = [
  {
    name: "Ubuntu KDE (Modded OS)",
    description: "Update Ubuntu KDE Modded OS from v18.04 (EOL) to v24.04 LTS. Includes KDE Plasma desktop environment with modern features. This is a critical update to ensure users have security patches and latest KDE improvements.",
    currentVersion: "v18.04",
    targetVersion: "v24.04 LTS",
    type: "modded_os",
    tier: "lts",
    desktopEnvironment: "KDE",
    baseBountyAmount: 130,
    currency: "USD",
    upvoteMultiplier: 5,
    status: "open",
    priority: "critical",
    estimatedImpact: "High priority - EOL version needs urgent security update. Modern KDE version will attract developers and professionals.",
  },
  {
    name: "Debian XFCE (Modded OS)",
    description: "Update Debian XFCE Modded OS from v10 (EOL soon) to v12.8 LTS (Bookworm). XFCE provides a lightweight but feature-rich desktop environment. Debian LTS releases receive 5 years of support.",
    currentVersion: "v10",
    targetVersion: "v12.8 LTS",
    type: "modded_os",
    tier: "lts",
    desktopEnvironment: "XFCE",
    baseBountyAmount: 130,
    currency: "USD",
    upvoteMultiplier: 5,
    status: "open",
    priority: "critical",
    estimatedImpact: "High priority - Debian 10 reaching EOL. v12 LTS is stable and well-tested. Appeals to enterprise users.",
  },
  {
    name: "Manjaro XFCE (Modded OS)",
    description: "Update Manjaro XFCE Modded OS from v19 to v24.1 Xahea (latest stable rolling release). Includes latest packages, improved performance, and modern system utilities.",
    currentVersion: "v19",
    targetVersion: "v24.1 Xahea",
    type: "modded_os",
    tier: "latest",
    desktopEnvironment: "XFCE",
    baseBountyAmount: 130,
    currency: "USD",
    upvoteMultiplier: 5,
    status: "open",
    priority: "critical",
    estimatedImpact: "High priority - 5 years outdated. Latest version includes modern packages and better performance for Android environment.",
  },
  {
    name: "Fedora",
    description: "Update Fedora from v33 (4 years old) to v41 or v42 (latest). Fedora is known for bleeding-edge technologies and serves developers who want the latest tools. Package repositories for v33 are deprecated.",
    currentVersion: "v33",
    targetVersion: "v41 or v42",
    type: "oss",
    tier: "latest",
    desktopEnvironment: "Multiple (XFCE, LXDE, LXQT, KDE, i3, Awesome, Openbox, CLI)",
    baseBountyAmount: 80,
    currency: "USD",
    upvoteMultiplier: 5,
    status: "open",
    priority: "high",
    estimatedImpact: "Medium priority - Helps attract developers who use Fedora for cutting-edge software.",
  },
  {
    name: "Kali Linux",
    description: "Update Kali Linux from v21.2 (3 years old) to v2024.4 (latest). Kali is essential for security professionals and includes 14 new penetration testing tools in the latest version. Python 3.12 and latest security frameworks.",
    currentVersion: "v21.2",
    targetVersion: "v2024.4",
    type: "oss",
    tier: "latest",
    desktopEnvironment: "Multiple (XFCE, LXDE, LXQT, KDE, i3, Awesome, Openbox, CLI)",
    baseBountyAmount: 80,
    currency: "USD",
    upvoteMultiplier: 5,
    status: "open",
    priority: "high",
    estimatedImpact: "Medium priority - Security professionals need latest tools. Missing 3 years of security improvements.",
  },
  {
    name: "Arch Linux",
    description: "Update Arch Linux base ISO from 2021.07.01 to 2024.12.01 (rolling release). Arch is a favorite among advanced users and includes latest packages, updated installation guides, and improved device support.",
    currentVersion: "2021.07.01",
    targetVersion: "2024.12.01",
    type: "oss",
    tier: "latest",
    desktopEnvironment: "Multiple (XFCE, LXDE, Awesome, i3, Openbox, CLI)",
    baseBountyAmount: 70,
    currency: "USD",
    upvoteMultiplier: 5,
    status: "open",
    priority: "high",
    estimatedImpact: "Medium priority - Base ISO refresh improves installation experience for advanced users.",
  },
  {
    name: "Alpine Linux",
    description: "Update Alpine Linux from v3.10 (EOL) to v3.20 LTS (supported until May 2027). Alpine is prized for its minimal footprint and security focus. LTS version provides 5 years of support.",
    currentVersion: "v3.10",
    targetVersion: "v3.20 LTS",
    type: "oss",
    tier: "lts",
    desktopEnvironment: "XFCE / CLI",
    baseBountyAmount: 60,
    currency: "USD",
    upvoteMultiplier: 5,
    status: "open",
    priority: "medium",
    estimatedImpact: "Medium priority - Niche distro but important for container/edge computing users who need minimal, secure systems.",
  },
];

export const seedDistros = mutation({
  args: {},
  handler: async (ctx) => {
    const effect = Effect.gen(function* () {
      const insertedIds: string[] = [];
      for (const bounty of BOUNTIES_DATA) {
        const distroId = yield* Effect.tryPromise(() =>
          ctx.db.insert("distro", {
            name: bounty.name,
            description: bounty.description,
            currentVersion: bounty.currentVersion,
            targetVersion: bounty.targetVersion,
            type: bounty.type,
            tier: bounty.tier,
            desktopEnvironment: bounty.desktopEnvironment || undefined,
            baseBountyAmount: bounty.baseBountyAmount,
            currency: bounty.currency,
            currentBountyAmount: bounty.baseBountyAmount,
            upvoteMultiplier: bounty.upvoteMultiplier,
            status: bounty.status,
            priority: bounty.priority,
            estimatedImpact: bounty.estimatedImpact || undefined,
            upvoteCount: 0,
          })
        );
        insertedIds.push(distroId);
      }

      return {
        success: true,
        message: `Successfully seeded ${insertedIds.length} bounties`,
        insertedIds,
      };
    });

    return await Effect.runPromise(effect);
  },
});


export const getAllDistros = query({
  args: {},
  handler: async (ctx) => {
    const effect = Effect.gen(function* () {
      const distros = yield* Effect.tryPromise(() => ctx.db.query("distro").collect());
      return distros;
    });

    return await Effect.runPromise(effect);
  },
});

export const getAllDistrosWithUserUpvotes = query({
  args: {},
  handler: async (ctx) =>{
    return Effect.runPromise(Effect.gen(function* (){
      const distros = yield* Effect.tryPromise(() => ctx.db.query("distro").collect());
      const identity  = yield* Effect.tryPromise(() => ctx.auth.getUserIdentity())
      const userId = identity?.subject;

      const distroWithUpvotes = yield* Effect.all(
        distros.map(distro=>
          Effect.gen(function*(){
            const upvoteRecord = yield* Effect.tryPromise(() => ctx.db.query("upvote").filter((q)=> q.and(q.eq(q.field("userId"), userId), q.eq(q.field("distroId"), distro._id))).first())
            return {
              ...distro,
              upvoted: !!upvoteRecord
            }
          })
        )
      )
      return distroWithUpvotes
    }))
  }
})

export const getDistroById = query({
  args: { distroId: v.id("distro") },
  handler: async (ctx, { distroId }) => {
    return Effect.runPromise(
      Effect.gen(function* () {
        const distro = yield* Effect.tryPromise(() => ctx.db.get(distroId));
        if (!distro) {
          throw new Error("Distro not found");
        }

        const submissionCount = yield* Effect.tryPromise(() =>
          ctx.db
            .query("submission")
            .withIndex("distroId", (q) => q.eq("distroId", distroId))
            .collect()
            .then((submissions) => submissions.length)
        );

        let upvoted = false;
        const identity = yield* Effect.tryPromise(() =>
          ctx.auth.getUserIdentity()
        );
        if (identity?.subject) {
          const upvoteRecord = yield* Effect.tryPromise(() =>
            ctx.db
              .query("upvote")
              .withIndex("userIdAndDistroId", (q) =>
                q.eq("userId", identity.subject).eq("distroId", distroId)
              )
              .first()
          );
          upvoted = !!upvoteRecord;
        }

        return {
          ...distro,
          submissionCount,
          upvoted,
        };
      }).pipe(
        Effect.catchAll((error) => {
          return Effect.fail(error);
        })
      )
    );
  },
});
