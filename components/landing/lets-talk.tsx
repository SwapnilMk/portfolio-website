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
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:mswapnil218@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section className="cv-auto no-js-visible border-t border-dashed pt-6">
      <h2 className="section-heading">Let&apos;s talk</h2>

      <div className="grid grid-cols-1 border-t sm:grid-cols-2">
        {/* Left column */}
        <div className="flex flex-col justify-between border-b p-6 sm:border-b-0 sm:border-r">
          <div className="space-y-2">
            <h3 className="text-base font-semibold text-foreground">
              Have something in mind?
            </h3>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Open to full-stack engineering roles, freelance builds, and
              technical collaborations.
            </p>
          </div>

          <div className="my-5 divide-y border-y text-xs">
            <Link
              href="mailto:mswapnil218@gmail.com"
              className="flex items-center justify-between py-2.5 text-muted-foreground transition-colors hover:text-foreground"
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
              className="flex items-center justify-between py-2.5 text-muted-foreground transition-colors hover:text-foreground"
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
              className="flex items-center justify-between py-2.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="flex items-center gap-2 font-mono">
                <FaXTwitter className="size-3.5" />
                @Swapy_mk
              </span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>

          <p className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
            <MapPin className="size-3 text-primary" />
            {personalClientConfig.location.label} · Remote friendly
          </p>
        </div>

        {/* Right column: form */}
        <form onSubmit={handleSubmit} className="space-y-3 p-6">
          <h3 className="text-sm font-semibold text-foreground">
            Send a message
          </h3>
          <input
            type="text"
            required
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-9 w-full rounded-md border bg-background px-3 text-sm outline-none focus:border-primary"
          />
          <input
            type="email"
            required
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-9 w-full rounded-md border bg-background px-3 text-sm outline-none focus:border-primary"
          />
          <textarea
            required
            rows={3}
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full resize-none rounded-md border bg-background p-3 text-sm outline-none focus:border-primary"
          />
          <button
            type="submit"
            className="inline-flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-foreground px-4 font-mono text-xs font-medium text-background transition-opacity hover:opacity-90"
          >
            <Send className="size-3.5" />
            {sent ? "Opening email client..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}
