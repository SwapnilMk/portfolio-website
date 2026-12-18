"use client";

import { ArrowUpRight } from "@/components/shared/site-icons";
import { personalClientConfig } from "@/config/site-client";
import { Mail, MapPin, Send } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { FaLinkedin, FaXTwitter } from "react-icons/fa6";

export function LetsTalk() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        setStatus("error");
        setErrorMessage(data?.error ?? "Failed to send message.");
        return;
      }

      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again.");
    }
  };

  return (
    <section className="cv-auto no-js-visible border-t border-dashed pt-6">
      <h2 className="section-heading">Let&apos;s talk</h2>

      <div className="grid grid-cols-1 border-t sm:grid-cols-2">
        {/* Left column */}
        <div className="flex flex-col justify-between border-b p-6 sm:border-r sm:border-b-0">
          <div className="space-y-2">
            <h3 className="text-foreground text-base font-semibold">
              Have something in mind?
            </h3>
            <p className="text-muted-foreground text-xs leading-relaxed">
              Open to full-stack engineering roles, freelance builds, and
              technical collaborations.
            </p>
          </div>

          <div className="my-5 divide-y border-y text-xs">
            <Link
              href="mailto:mswapnil218@gmail.com"
              className="text-muted-foreground hover:text-foreground flex items-center justify-between py-2.5 transition-colors"
            >
              <span className="flex items-center gap-2 font-mono">
                <Mail className="size-3.5" />
                mswapnil218@gmail.com
              </span>
              <ArrowUpRight className="size-3.5" />
            </Link>
            <Link
              href="https://www.linkedin.com/in/swapnilmk/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground flex items-center justify-between py-2.5 transition-colors"
            >
              <span className="flex items-center gap-2 font-mono">
                <FaLinkedin className="size-3.5" />
                linkedin.com/in/swapnilmk
              </span>
              <ArrowUpRight className="size-3.5" />
            </Link>
            <Link
              href="https://x.com/Swapy_mk"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground flex items-center justify-between py-2.5 transition-colors"
            >
              <span className="flex items-center gap-2 font-mono">
                <FaXTwitter className="size-3.5" />
                @Swapy_mk
              </span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>

          <p className="text-muted-foreground flex items-center gap-1.5 font-mono text-[11px]">
            <MapPin className="text-primary size-3" />
            {personalClientConfig.location.label} · Remote friendly
          </p>
        </div>

        {/* Right column: form */}
        <form onSubmit={handleSubmit} className="space-y-3 p-6">
          <h3 className="text-foreground text-sm font-semibold">
            Send a message
          </h3>
          <input
            type="text"
            required
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-background focus:border-primary h-9 w-full rounded-md border px-3 text-sm outline-none"
          />
          <input
            type="email"
            required
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-background focus:border-primary h-9 w-full rounded-md border px-3 text-sm outline-none"
          />
          <textarea
            required
            rows={3}
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="bg-background focus:border-primary w-full resize-none rounded-md border p-3 text-sm outline-none"
          />
          {status === "error" && errorMessage && (
            <p className="text-destructive font-mono text-xs">{errorMessage}</p>
          )}
          <button
            type="submit"
            disabled={status === "sending"}
            className="bg-foreground text-background inline-flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-md px-4 font-mono text-xs font-medium transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send className="size-3.5" />
            {status === "sending"
              ? "Sending..."
              : status === "sent"
                ? "Message sent!"
                : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}
