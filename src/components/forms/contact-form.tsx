"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  INQUIRY_TYPES,
  INQUIRY_TYPE_CONTENT,
  contactSchema,
  isInquiryType,
  type ContactFormData,
  type InquiryType,
} from "@/lib/contact-schema";

function ContactFormHeader({ inquiryType }: { inquiryType: InquiryType }) {
  const content = INQUIRY_TYPE_CONTENT[inquiryType];

  return (
    <>
      <h2 className="text-xl font-semibold">{content.heading}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{content.description}</p>
    </>
  );
}

export function ContactFormFallback() {
  return (
    <>
      <ContactFormHeader inquiryType="consultation" />
      <div className="mt-8 h-96 animate-pulse rounded-xl bg-muted/40" />
    </>
  );
}

export function ContactForm() {
  const requestedInquiry = useSearchParams().get("inquiry");
  const initialInquiryType = isInquiryType(requestedInquiry) ? requestedInquiry : "consultation";

  return <InquiryForm key={initialInquiryType} initialInquiryType={initialInquiryType} />;
}

function InquiryForm({ initialInquiryType }: { initialInquiryType: InquiryType }) {
  const [submittedType, setSubmittedType] = useState<InquiryType | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { inquiryType: initialInquiryType },
  });

  const inquiryType = useWatch({ control, name: "inquiryType" }) ?? "consultation";
  const content = INQUIRY_TYPE_CONTENT[inquiryType];

  const onSubmit = async (data: ContactFormData) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError("root", {
          message:
            result.error ??
            "We couldn't send your message. Please try again or email us directly.",
        });
        return;
      }

      setSubmittedType(data.inquiryType ?? "consultation");
    } catch {
      setError("root", {
        message: "Network error. Please check your connection and try again.",
      });
    }
  };

  if (submittedType) {
    const submittedContent = INQUIRY_TYPE_CONTENT[submittedType];

    return (
      <>
        <ContactFormHeader inquiryType={submittedType} />
        <div className="mt-8 rounded-2xl border border-accent/20 bg-accent/5 p-8 text-center">
          <h3 className="text-xl font-semibold">{submittedContent.successTitle}</h3>
          <p className="mt-2 text-muted-foreground">{submittedContent.successMessage}</p>
        </div>
      </>
    );
  }

  return (
    <>
      <ContactFormHeader inquiryType={inquiryType} />
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6" noValidate>
        <div className="space-y-2">
          <Label htmlFor="inquiryType">Inquiry Type</Label>
          <select
            id="inquiryType"
            className="flex h-11 w-full rounded-lg border border-border bg-background px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            {...register("inquiryType")}
          >
            {INQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {INQUIRY_TYPE_CONTENT[type].label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" placeholder="John Smith" {...register("name")} />
            {errors.name && (
              <p className="text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Business Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="john@company.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="company">Company</Label>
            <Input
              id="company"
              placeholder="Your organization"
              {...register("company")}
            />
            {errors.company && (
              <p className="text-xs text-red-500">{errors.company.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="role">Role (Optional)</Label>
            <Input
              id="role"
              placeholder="CEO, Founder, CTO..."
              {...register("role")}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="message">How can we help?</Label>
          <Textarea
            id="message"
            placeholder={content.messagePlaceholder}
            rows={5}
            {...register("message")}
          />
          {errors.message && (
            <p className="text-xs text-red-500">{errors.message.message}</p>
          )}
        </div>

        {errors.root && (
          <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {errors.root.message}
          </p>
        )}

        <Button
          type="submit"
          size="lg"
          className="w-full sm:w-auto"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : content.submitLabel}
        </Button>
      </form>
    </>
  );
}
