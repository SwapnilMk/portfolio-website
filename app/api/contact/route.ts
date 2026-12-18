import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type ContactPayload = {
  name?: string;
  email?: string;
  message?: string;
};

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 },
    );
  }

  const formLink = process.env.GOOGLE_FORM_LINK?.trim();
  const nameField = process.env.GOOGLE_FORM_FIELD_ID_NAME?.trim();
  const emailField = process.env.GOOGLE_FORM_FIELD_ID_EMAIL?.trim();
  const messageField = process.env.GOOGLE_FORM_FIELD_ID_MESSAGE?.trim();

  if (!formLink || !nameField || !emailField || !messageField) {
    return NextResponse.json(
      { error: "Contact form is not configured." },
      { status: 500 },
    );
  }

  const endpoint = formLink.endsWith("/formResponse")
    ? formLink
    : `${formLink.replace(/\/+$/, "")}/formResponse`;

  const formData = new URLSearchParams();
  formData.append(nameField, name);
  formData.append(emailField, email);
  formData.append(messageField, message);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData.toString(),
      redirect: "manual",
      signal: AbortSignal.timeout(8000),
    });

    if (response.ok || (response.status >= 300 && response.status < 400)) {
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json(
      { error: "Failed to submit message to Google Form." },
      { status: 502 },
    );
  } catch {
    return NextResponse.json(
      { error: "Could not reach Google Form endpoint." },
      { status: 502 },
    );
  }
}
