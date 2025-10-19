"use client";

import { Suspense } from "react";
import { PageShell } from "@/components/page-shell";
import { SubmitForm } from "./_components/submit-form";

export default function SubmitPage() {
  return (
    <PageShell
      title="Submit Your Solution"
      description="Fill out the form below to submit your bounty solution"
      containerWidth="3xl"
    >
      <Suspense fallback={<div>Loading form...</div>}>
        <SubmitForm />
      </Suspense>
    </PageShell>
  );
}
