import { z } from "zod";

// URL validation helper
const urlSchema = z
  .string()
  .url("Must be a valid URL")
  .refine(
    (url) => url.startsWith("http://") || url.startsWith("https://"),
    "URL must start with http:// or https://"
  );

// Text validation for documentation fields
const textSchema = z.string().min(1, "This field is required");

// Base submission schema with common fields
const baseSubmissionSchema = z.object({
  distroId: z.string().min(1, "Distro is required"),
  installationGuideUrl: textSchema,
  technicalBreakdownUrl: textSchema,
  knownIssuesUrl: textSchema,
  maintenanceGuideUrl: textSchema,
});

// Schema for modded OS (requires repoUrl)
export const moddedOsSubmissionSchema = baseSubmissionSchema.extend({
  repoUrl: urlSchema,
  prUrl: z.string().optional(),
});

// Schema for open source (requires prUrl)
export const ossSubmissionSchema = baseSubmissionSchema.extend({
  prUrl: urlSchema,
  repoUrl: z.string().optional(),
});

// Combined schema that validates based on distro type
export const submissionSchema = z
  .union([moddedOsSubmissionSchema, ossSubmissionSchema])
  .superRefine((data, ctx) => {
    // At least one URL (prUrl or repoUrl) must be provided
    if (!data.prUrl && !data.repoUrl) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          "Either Pull Request URL or Repository URL must be provided",
        path: ["prUrl"],
      });
    }
  });

export type SubmissionFormData = z.infer<typeof submissionSchema>;
export type ModdedOsSubmission = z.infer<typeof moddedOsSubmissionSchema>;
export type OssSubmission = z.infer<typeof ossSubmissionSchema>;

// Schema for getting submission details (used in forms)
export const submitFormSchema = z.object({
  distroId: z.string().min(1, "Distro is required"),
  distroType: z.enum(["modded_os", "oss"]),
  repoUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  prUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  contributorConfirmed: z.boolean().refine((val) => val === true, {
    message: "You must confirm that andronixApp has been added as a contributor",
  }),
  installationGuideUrl: textSchema,
  technicalBreakdownUrl: textSchema,
  knownIssuesUrl: textSchema,
  maintenanceGuideUrl: textSchema,
});

export type SubmitFormData = z.infer<typeof submitFormSchema>;
