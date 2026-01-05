import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/lib/config";

// Initialize Resend - will be undefined if no API key
const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

interface QuoteFormData {
  name: string;
  company: string;
  phone: string;
  email: string;
  address: string;
  stallCount: string;
  services: string[];
  timing: string;
  notes: string;
  files?: string[];
}

export async function POST(request: NextRequest) {
  try {
    const data: QuoteFormData = await request.json();

    // Validate required fields
    if (!data.name || !data.phone || !data.email || !data.address) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Format email content
    const emailHtml = `
      <h2>New Quote Request</h2>
      <p><strong>From:</strong> ${data.name}</p>
      <p><strong>Company:</strong> ${data.company || "N/A"}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Property Address:</strong> ${data.address}</p>
      <p><strong>Stall Count:</strong> ${data.stallCount || "Not specified"}</p>
      <p><strong>Services Requested:</strong> ${data.services.length > 0 ? data.services.join(", ") : "Not specified"}</p>
      <p><strong>Preferred Timing:</strong> ${data.timing || "Not specified"}</p>
      <p><strong>Additional Notes:</strong></p>
      <p>${data.notes || "None"}</p>
      ${data.files && data.files.length > 0 ? `<p><strong>Photos attached:</strong> ${data.files.join(", ")}</p>` : ""}
    `;

    const emailText = `
New Quote Request

From: ${data.name}
Company: ${data.company || "N/A"}
Phone: ${data.phone}
Email: ${data.email}
Property Address: ${data.address}
Stall Count: ${data.stallCount || "Not specified"}
Services Requested: ${data.services.length > 0 ? data.services.join(", ") : "Not specified"}
Preferred Timing: ${data.timing || "Not specified"}

Additional Notes:
${data.notes || "None"}

${data.files && data.files.length > 0 ? `Photos attached: ${data.files.join(", ")}` : ""}
    `;

    // Send email if Resend is configured
    if (resend) {
      await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev",
        to: siteConfig.email,
        replyTo: data.email,
        subject: `Quote Request: ${data.address}`,
        html: emailHtml,
        text: emailText,
      });
    } else {
      // Log to console if Resend not configured (for development)
      console.log("=== NEW QUOTE REQUEST ===");
      console.log(emailText);
      console.log("========================");
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Quote form error:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}
