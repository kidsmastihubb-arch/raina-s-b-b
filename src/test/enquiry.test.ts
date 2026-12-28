import { describe, expect, it } from "vitest";

import { bookingEnquirySchema } from "@/lib/enquiry";

const futureDate = (offsetDays: number) => {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

const validEnquiry = {
  name: "Asha Sharma",
  phone: "+91 98765 43210",
  checkIn: futureDate(7),
  checkOut: futureDate(9),
  adults: "2",
  children: "0",
  roomPreference: "",
  message: "",
};

describe("booking enquiry rules", () => {
  it("requires check-out after check-in", () => {
    const result = bookingEnquirySchema.safeParse({ ...validEnquiry, checkOut: validEnquiry.checkIn });

    expect(result.success).toBe(false);
  });

  it("requires at least one adult", () => {
    const result = bookingEnquirySchema.safeParse({ ...validEnquiry, adults: "0" });

    expect(result.success).toBe(false);
  });

  it("rejects a check-in date in the past", () => {
    const result = bookingEnquirySchema.safeParse({ ...validEnquiry, checkIn: futureDate(-1) });

    expect(result.success).toBe(false);
  });
});
