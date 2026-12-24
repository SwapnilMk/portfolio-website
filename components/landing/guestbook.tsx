"use client";

import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import { ArrowUpRight } from "@/components/shared/site-icons";
import {
  initialGuestbookEntries,
  type GuestbookEntry,
} from "@/config/guestbook";
import { cn } from "@/lib/utils";
import { Heart, Pin, Plus } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";

const STORAGE_KEY = "swapnil:guestbook-entries-v2";
const LEGACY_STORAGE_KEY = "swapnil:guestbook-entries";

export function Guestbook({ limit = 4 }: { limit?: number }) {
  const [entries, setEntries] = useState<GuestbookEntry[]>(
    initialGuestbookEntries,
  );
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [showForm, setShowForm] = useState(false);
  const [author, setAuthor] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      localStorage.removeItem(LEGACY_STORAGE_KEY);
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as GuestbookEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          queueMicrotask(() => {
            setEntries(parsed);
          });
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const persist = (next: GuestbookEntry[]) => {
    setEntries(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const toggleLike = (id: string) => {
    const isLiked = Boolean(liked[id]);
    setLiked((prev) => ({ ...prev, [id]: !isLiked }));
    persist(
      entries.map((entry) =>
        entry.id === id
          ? { ...entry, likes: Math.max(0, entry.likes + (isLiked ? -1 : 1)) }
          : entry,
      ),
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanAuthor = author.trim();
    const cleanMessage = message.trim();
    if (!cleanAuthor || !cleanMessage) return;

    const newEntry: GuestbookEntry = {
      id: `gb-${Date.now()}`,
      author: cleanAuthor,
      message: cleanMessage,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      }),
      likes: 1,
    };

    const pinned = entries.filter((item) => item.pinned);
    const others = entries.filter((item) => !item.pinned);
    persist([...pinned, newEntry, ...others]);
    setAuthor("");
    setMessage("");
    setShowForm(false);
  };

  const visible = limit > 0 ? entries.slice(0, limit) : entries;

  return (
    <section className="cv-auto no-js-visible border-t border-dashed pt-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pr-6">
        <h2 className="section-heading">Guestbook</h2>
        <div className="flex items-center gap-3">
          <PortfolioSticker name="reactions" size={18} />
          <button
            type="button"
            onClick={() => setShowForm((s) => !s)}
            className="text-muted-foreground hover:bg-muted/30 hover:text-foreground inline-flex cursor-pointer items-center gap-1 rounded-md border border-dashed px-2.5 py-1 font-mono text-[11px] transition-colors"
          >
            <Plus className="size-3" />
            Leave a note
          </button>
          {limit > 0 && (
            <Link
              href="/guestbook"
              className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 font-mono text-xs transition-colors"
            >
              View all
              <ArrowUpRight className="size-3.5" />
            </Link>
          )}
        </div>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-muted/10 space-y-3 border-t border-dashed px-6 py-4"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              type="text"
              required
              placeholder="Your name"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="bg-background focus:border-primary h-9 rounded-md border px-3 text-sm outline-none"
            />
            <input
              type="text"
              required
              placeholder="Write a short note..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="bg-background focus:border-primary h-9 rounded-md border px-3 text-sm outline-none"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-muted-foreground hover:text-foreground cursor-pointer px-3 py-1 font-mono text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-foreground text-background cursor-pointer rounded-md px-3.5 py-1 font-mono text-xs hover:opacity-90"
            >
              Post note
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 border-t sm:grid-cols-2">
        {visible.map((entry, idx) => (
          <div
            key={entry.id}
            className={cn(
              "relative flex flex-col justify-between border-b p-5",
              idx % 2 === 0 && "sm:border-r",
            )}
          >
            <div className="space-y-2">
              {entry.pinned && (
                <span className="text-primary inline-flex items-center gap-1 rounded-sm border border-dashed px-1.5 py-0.5 font-mono text-[10px]">
                  <Pin className="size-2.5" />
                  Pinned
                </span>
              )}
              <p className="text-foreground text-sm leading-relaxed">
                &ldquo;{entry.message}&rdquo;
              </p>
            </div>

            <div className="text-muted-foreground mt-4 flex items-center justify-between text-xs">
              <span className="text-foreground font-medium">
                {entry.author}
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => toggleLike(entry.id)}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] transition-colors hover:text-rose-500",
                    liked[entry.id] && "text-rose-500",
                  )}
                >
                  <Heart
                    className={cn("size-3", liked[entry.id] && "fill-current")}
                  />
                  <span>{entry.likes}</span>
                </button>
                <span className="font-mono text-[11px]">{entry.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
