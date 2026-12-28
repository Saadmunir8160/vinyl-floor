import { z } from "zod";

export const QUOTE_STATUSES = [
  "New",
  "Contacted",
  "Quotation Sent",
  "Approved",
  "Rejected",
  "Completed",
] as const;

export const PARTNER_STATUSES = [
  "New",
  "Contacted",
  "Approved",
  "Rejected",
] as const;

export const CONTACT_STATUSES = ["New", "Read", "Replied"] as const;

export const ALLOWED_UPLOAD_MIME_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "application/pdf",
] as const;

export const MAX_UPLOAD_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export const quoteRequestSchema = z.object({
  full_name: z.string().trim().min(2, "Full name is required").max(120),
  company_name: z.string().trim().max(120).optional().or(z.literal("")),
  whatsapp_number: z
    .string()
    .trim()
    .min(8, "Valid WhatsApp number is required")
    .max(25),
  email: z
    .string()
    .trim()
    .email("Invalid email address")
    .optional()
    .or(z.literal("")),
  city: z.string().trim().min(2, "City is required").max(80),
  service_type: z.string().trim().min(2, "Service type is required").max(100),
  project_area_sqm: z
    .string()
    .trim()
    .min(1, "Project area is required")
    .max(80),
  project_location: z.string().trim().max(200).optional().or(z.literal("")),
  expected_start_date: z.string().trim().max(40).optional().or(z.literal("")),
  project_description: z.string().trim().max(2000).optional().or(z.literal("")),
  attachment_urls: z.array(z.string().trim().max(500)).max(10).default([]),
});

export const partnerInquirySchema = z.object({
  contact_person: z
    .string()
    .trim()
    .min(2, "Contact person is required")
    .max(120),
  company_name: z.string().trim().min(2, "Company name is required").max(120),
  whatsapp_number: z
    .string()
    .trim()
    .min(8, "Valid WhatsApp number is required")
    .max(25),
  email: z
    .string()
    .trim()
    .email("Invalid email address")
    .optional()
    .or(z.literal("")),
  city: z.string().trim().min(2, "City is required").max(80),
  business_type: z.string().trim().min(2, "Business type is required").max(100),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

export const contactMessageSchema = z.object({
  full_name: z.string().trim().min(2, "Full name is required").max(120),
  email: z
    .string()
    .trim()
    .email("Invalid email address")
    .optional()
    .or(z.literal("")),
  whatsapp_number: z
    .string()
    .trim()
    .min(8, "Valid WhatsApp number is required")
    .max(25),
  subject: z.string().trim().max(160).optional().or(z.literal("")),
  message: z.string().trim().min(5, "Message is required").max(2000),
});

export const quoteStatusUpdateSchema = z.object({
  status: z.enum(QUOTE_STATUSES),
});

export const partnerStatusUpdateSchema = z.object({
  status: z.enum(PARTNER_STATUSES),
});

export const contactStatusUpdateSchema = z.object({
  status: z.enum(CONTACT_STATUSES),
});
