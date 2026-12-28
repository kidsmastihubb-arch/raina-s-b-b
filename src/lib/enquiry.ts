import { z } from "zod";

export const bookingEnquirySchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Please enter your name.")
      .max(100, "Name must be 100 characters or fewer."),
    phone: z
      .string()
      .trim()
      .min(7, "Please enter a valid phone number.")
      .max(20, "Phone number must be 20 characters or fewer.")
      .regex(/^\+?[0-9\s()-]+$/, "Please enter a valid phone number."),
    checkIn: z.iso.date("Please choose a valid check-in date."),
    checkOut: z.iso.date("Please choose a valid check-out date."),
    adults: z.coerce.number().int("Adults must be a whole number.").min(1, "At least one adult is required.").max(20, "Please call to enquire for larger groups."),
    children: z.coerce.number().int("Children must be a whole number.").min(0, "Children cannot be a negative number.").max(20, "Please call to enquire for larger groups."),
    roomPreference: z.string().max(120, "Please keep your room preference under 120 characters."),
    message: z.string().trim().max(500, "Please keep your message under 500 characters."),
  })
  .superRefine((details, context) => {
    if (details.checkOut <= details.checkIn) {
      context.addIssue({
        code: "custom",
        path: ["checkOut"],
        message: "Check-out must be after check-in.",
      });
    }

    const now = new Date();
    const localToday = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    if (details.checkIn < localToday) {
      context.addIssue({
        code: "custom",
        path: ["checkIn"],
        message: "Check-in cannot be in the past.",
      });
    }
  });