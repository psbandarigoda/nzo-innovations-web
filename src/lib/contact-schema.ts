import { z } from "zod";

export const INQUIRY_TYPES = [
  "consultation",
  "business-partnership",
  "strategic-partnership",
] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number];

export const INQUIRY_TYPE_CONTENT: Record<
  InquiryType,
  {
    label: string;
    heading: string;
    description: string;
    messagePlaceholder: string;
    submitLabel: string;
    successTitle: string;
    successMessage: string;
    emailSubject: string;
    emailHeading: string;
  }
> = {
  consultation: {
    label: "Technology Consultation",
    heading: "Book a Consultation",
    description:
      "Tell us about your business and technology goals. We'll respond within one business day.",
    messagePlaceholder: "Tell us about your technology challenges, goals, and timeline...",
    submitLabel: "Request Consultation",
    successTitle: "Thank you for reaching out",
    successMessage:
      "Our advisory team will review your inquiry and respond within one business day.",
    emailSubject: "Consultation request",
    emailHeading: "New consultation request",
  },
  "business-partnership": {
    label: "Business Partnership",
    heading: "Become a Business Partner",
    description:
      "Tell us about your business and how you would like to work with nZO. We'll respond within one business day.",
    messagePlaceholder:
      "Tell us about your business, the solutions you are interested in and your goals...",
    submitLabel: "Submit Partnership Inquiry",
    successTitle: "Thank you for your interest in partnering with nZO",
    successMessage:
      "Our team will review your partnership inquiry and respond within one business day.",
    emailSubject: "Business partnership inquiry",
    emailHeading: "New business partnership inquiry",
  },
  "strategic-partnership": {
    label: "Strategic Partnership",
    heading: "Explore a Strategic Partnership",
    description:
      "Tell us about your organization and the collaboration you have in mind. We'll respond within one business day.",
    messagePlaceholder:
      "Tell us about your organization, the opportunity and how you would like to collaborate...",
    submitLabel: "Submit Partnership Inquiry",
    successTitle: "Thank you for your interest in partnering with nZO",
    successMessage:
      "Our team will review your partnership inquiry and respond within one business day.",
    emailSubject: "Strategic partnership inquiry",
    emailHeading: "New strategic partnership inquiry",
  },
};

export function isInquiryType(value: unknown): value is InquiryType {
  return INQUIRY_TYPES.includes(value as InquiryType);
}

export const contactSchema = z.object({
  inquiryType: z.enum(INQUIRY_TYPES).optional(),
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Please enter a valid email"),
  company: z.string().trim().min(1, "Company name is required"),
  role: z.string().trim().optional(),
  message: z.string().trim().min(20, "Please provide more detail about your needs"),
});

export type ContactFormData = z.infer<typeof contactSchema>;
