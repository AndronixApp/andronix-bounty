"use client";

import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery, useMutation } from "convex/react";
import { api } from "@bounty/backend/convex/_generated/api";
import type { Id } from "@bounty/backend/convex/_generated/dataModel";
import { submitFormSchema, type SubmitFormData } from "@/lib/schemas/submission";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { P, Muted } from "@/components/ui/typography";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

export function SubmitForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();

  const distroId = searchParams.get("distro");
  const distros = useQuery(api.distro.getAllDistros, {});
  const createSubmission = useMutation(api.submission.createSubmission);

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SubmitFormData>({
    resolver: zodResolver(submitFormSchema),
    defaultValues: {
      distroId: distroId || "",
      distroType: "modded_os",
      contributorConfirmed: false,
    },
  });

  const selectedDistroId = watch("distroId");
  useEffect(() => {
    if (selectedDistroId && distros) {
      const distro = distros.find((d) => d._id === selectedDistroId);
      if (distro) {
        setValue("distroType", distro.type);
      }
    }
  }, [selectedDistroId, distros, setValue]);

  const distroType = watch("distroType");

  const onSubmit = async (data: SubmitFormData) => {
    try {
      await createSubmission({
        distroId: data.distroId as Id<"distro">,
        prUrl: data.prUrl || undefined,
        repoUrl: data.repoUrl || undefined,
        installationGuideUrl: data.installationGuideUrl,
        technicalBreakdownUrl: data.technicalBreakdownUrl,
        knownIssuesUrl: data.knownIssuesUrl,
        maintenanceGuideUrl: data.maintenanceGuideUrl,
      });

      toast({
        title: "Success!",
        description: "Your submission has been created successfully.",
      });

      router.push("/submissions");
    } catch (error) {
      toast({
        title: "Error",
        description:
          error instanceof Error ? error.message : "Failed to create submission",
        variant: "destructive",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-5">
      <div className="space-y-2">
        <label htmlFor="distroId" className="block">
          <P className="text-sm font-medium">Select Distro *</P>
        </label>
        <Select
          value={selectedDistroId}
          onValueChange={(value) => setValue("distroId", value)}
        >
          <SelectTrigger id="distroId">
            <SelectValue placeholder="Choose a distro to work on..." />
          </SelectTrigger>
          <SelectContent>
            {distros?.map((distro) => (
              <SelectItem key={distro._id} value={distro._id}>
                {distro.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.distroId && (
          <Muted className="text-red-500">{errors.distroId.message}</Muted>
        )}
      </div>

      <input type="hidden" {...register("distroType")} />

      {distroType === "modded_os" && (
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="repoUrl" className="block">
              <P className="text-sm font-medium">Repository URL *</P>
            </label>
            <Input
              id="repoUrl"
              placeholder="https://github.com/your-org/repo"
              {...register("repoUrl")}
            />
            {errors.repoUrl && (
              <Muted className="text-red-500">{errors.repoUrl.message}</Muted>
            )}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Contributor Access</CardTitle>
            </CardHeader>
            <CardContent>
              <Controller
                name="contributorConfirmed"
                control={control}
                render={({ field }) => (
                  <div>
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="contributorConfirmed"
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                      <label
                        htmlFor="contributorConfirmed"
                        className="flex-1 cursor-pointer -mt-1"
                      >
                        <P className="text-sm font-medium">
                          I have added andronixApp as a contributor
                        </P>
                        <Muted className="text-xs">
                          This allows us to view and run your code to verify the
                          solution works correctly
                        </Muted>
                      </label>
                    </div>
                    {errors.contributorConfirmed && (
                      <Muted className="text-red-500 text-xs mt-3">
                        {errors.contributorConfirmed.message}
                      </Muted>
                    )}
                  </div>
                )}
              />
            </CardContent>
          </Card>
        </div>
      )}

      {distroType === "oss" && (
        <div className="space-y-2">
          <label htmlFor="prUrl" className="block">
            <P className="text-sm font-medium">Pull Request URL *</P>
          </label>
          <Input
            id="prUrl"
            placeholder="https://github.com/project/pull/123"
            {...register("prUrl")}
          />
          {errors.prUrl && (
            <Muted className="text-red-500">{errors.prUrl.message}</Muted>
          )}
        </div>
      )}

      <div className="space-y-2">
        <label htmlFor="installationGuideUrl" className="block">
          <P className="text-sm font-medium">Installation Guide *</P>
        </label>
        <Textarea
          id="installationGuideUrl"
          placeholder="Enter installation guide content or reference"
          className="min-h-[80px]"
          {...register("installationGuideUrl")}
        />
        {errors.installationGuideUrl && (
          <Muted className="text-red-500">
            {errors.installationGuideUrl.message}
          </Muted>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="technicalBreakdownUrl" className="block">
          <P className="text-sm font-medium">Technical Breakdown *</P>
        </label>
        <Textarea
          id="technicalBreakdownUrl"
          placeholder="Enter technical breakdown content or reference"
          className="min-h-[80px]"
          {...register("technicalBreakdownUrl")}
        />
        {errors.technicalBreakdownUrl && (
          <Muted className="text-red-500">
            {errors.technicalBreakdownUrl.message}
          </Muted>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="knownIssuesUrl" className="block">
          <P className="text-sm font-medium">Known Issues *</P>
        </label>
        <Textarea
          id="knownIssuesUrl"
          placeholder="Enter known issues content or reference"
          className="min-h-[80px]"
          {...register("knownIssuesUrl")}
        />
        {errors.knownIssuesUrl && (
          <Muted className="text-red-500">
            {errors.knownIssuesUrl.message}
          </Muted>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="maintenanceGuideUrl" className="block">
          <P className="text-sm font-medium">Maintenance Guide *</P>
        </label>
        <Textarea
          id="maintenanceGuideUrl"
          placeholder="Enter maintenance guide content or reference"
          className="min-h-[80px]"
          {...register("maintenanceGuideUrl")}
        />
        {errors.maintenanceGuideUrl && (
          <Muted className="text-red-500">
            {errors.maintenanceGuideUrl.message}
          </Muted>
        )}
      </div>

      <div className="flex gap-3 pt-6">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting} className="flex-1">
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isSubmitting ? "Submitting..." : "Submit Solution"}
        </Button>
      </div>
    </form>
  );
}
