"use client";

import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import { ArrowUpRight } from "@/components/shared/site-icons";
import { SiteSticker } from "@/components/shared/site-sticker";
import { personalClientConfig } from "@/config/site-client";
import {
  Calendar,
  CheckCircle2,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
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
              href="https://cal.com/swapnilmk/15min"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground flex items-center justify-between py-2.5 transition-colors"
            >
              <span className="flex items-center gap-2 font-mono">
                <Calendar className="size-3.5" />
                cal.com/swapnilmk/15min
              </span>
              <ArrowUpRight className="size-3.5" />
            </Link>
            <Link
              href="mailto:info@iamswapnil.com"
              className="text-muted-foreground hover:text-foreground flex items-center justify-between py-2.5 transition-colors"
            >
              <span className="flex items-center gap-2 font-mono">
                <Mail className="size-3.5" />
                info@iamswapnil.com
              </span>
              <ArrowUpRight className="size-3.5" />
            </Link>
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
            <SiteSticker name="earth" size={18} />
            {personalClientConfig.location.label} · Remote friendly
          </p>
        </div>

        {/* Right column: form with animated confirmation */}
        <div className="flex flex-col justify-center p-6">
          <AnimatePresence mode="wait" initial={false}>
            {status === "sent" ? (
              <motion.div
                key="sent-card"
                initial={{ opacity: 0, scale: 0.94, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -10 }}
                transition={{ type: "spring", stiffness: 360, damping: 26 }}
                className="bg-muted/20 flex flex-col items-center justify-center space-y-3 rounded-lg border border-dashed p-6 text-center"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 420,
                    damping: 20,
                    delay: 0.08,
                  }}
                  className="flex size-11 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                >
                  <CheckCircle2 className="size-6" />
                </motion.div>

                <div className="space-y-1">
                  <h3 className="text-foreground text-sm font-semibold">
                    Message sent!
                  </h3>
                  <p className="text-muted-foreground text-xs">
                    Thanks for reaching out — I&apos;ll get back to you soon.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="text-muted-foreground hover:bg-muted/40 hover:text-foreground mt-1 cursor-pointer rounded-md border border-dashed px-3 py-1.5 font-mono text-[11px] transition-colors"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="contact-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-3"
              >
                <h3 className="text-foreground flex items-center gap-2 text-sm font-semibold">
                  <PortfolioSticker name="prompt" size={20} />
                  <span>Send a message</span>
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
                <AnimatePresence>
                  {status === "error" && errorMessage && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="text-destructive font-mono text-xs"
                    >
                      {errorMessage}
                    </motion.p>
                  )}
                </AnimatePresence>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="bg-foreground text-background inline-flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-md px-4 font-mono text-xs font-medium transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="size-3.5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="size-3.5" />
                      Send Message
                      <PortfolioSticker name="press-button" size={18} />
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
