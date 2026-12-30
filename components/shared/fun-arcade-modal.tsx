"use client";

import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import { playCopySound } from "@/lib/copy-sound";
import { cn } from "@/lib/utils";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  RotateCcw,
  Terminal,
  X,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";

type ArcadeMode = "snake" | "terminal";
type Point = { x: number; y: number };
type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

const GRID_SIZE = 14;
const SNAKE_BEST_KEY = "swapnil:snake-best";

function randomFood(snake: Point[]): Point {
  const occupied = new Set(snake.map((p) => `${p.x},${p.y}`));
  const free: Point[] = [];
  for (let y = 0; y < GRID_SIZE; y += 1) {
    for (let x = 0; x < GRID_SIZE; x += 1) {
      if (!occupied.has(`${x},${y}`)) free.push({ x, y });
    }
  }
  return free[Math.floor(Math.random() * free.length)] ?? { x: 2, y: 2 };
}

function MiniSnakeGame() {
  const [snake, setSnake] = useState<Point[]>([
    { x: 7, y: 7 },
    { x: 6, y: 7 },
    { x: 5, y: 7 },
  ]);
  const [food, setFood] = useState<Point>({ x: 10, y: 7 });
  const [gameOver, setGameOver] = useState(false);
  const [best, setBest] = useState(0);
  const dirRef = useRef<Direction>("RIGHT");

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(SNAKE_BEST_KEY) || "0");
      if (Number.isFinite(saved) && saved > 0) {
        queueMicrotask(() => setBest(saved));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const score = Math.max(0, snake.length - 3);

  const reset = useCallback(() => {
    const initial = [
      { x: 7, y: 7 },
      { x: 6, y: 7 },
      { x: 5, y: 7 },
    ];
    dirRef.current = "RIGHT";
    setSnake(initial);
    setFood(randomFood(initial));
    setGameOver(false);
  }, []);

  const setDirection = useCallback((next: Direction) => {
    const cur = dirRef.current;
    if (
      (cur === "UP" && next === "DOWN") ||
      (cur === "DOWN" && next === "UP") ||
      (cur === "LEFT" && next === "RIGHT") ||
      (cur === "RIGHT" && next === "LEFT")
    ) {
      return;
    }
    dirRef.current = next;
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (key === "arrowup" || key === "w") {
        e.preventDefault();
        setDirection("UP");
      } else if (key === "arrowdown" || key === "s") {
        e.preventDefault();
        setDirection("DOWN");
      } else if (key === "arrowleft" || key === "a") {
        e.preventDefault();
        setDirection("LEFT");
      } else if (key === "arrowright" || key === "d") {
        e.preventDefault();
        setDirection("RIGHT");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setDirection]);

  useEffect(() => {
    if (gameOver) return;
    const id = window.setInterval(() => {
      setSnake((prev) => {
        const head = prev[0];
        const d = dirRef.current;
        const nextHead: Point = {
          x:
            (head.x + (d === "RIGHT" ? 1 : d === "LEFT" ? -1 : 0) + GRID_SIZE) %
            GRID_SIZE,
          y:
            (head.y + (d === "DOWN" ? 1 : d === "UP" ? -1 : 0) + GRID_SIZE) %
            GRID_SIZE,
        };

        const hitsSelf = prev.some(
          (p) => p.x === nextHead.x && p.y === nextHead.y,
        );
        if (hitsSelf) {
          setGameOver(true);
          return prev;
        }

        const ate = nextHead.x === food.x && nextHead.y === food.y;
        const nextSnake = ate
          ? [nextHead, ...prev]
          : [nextHead, ...prev.slice(0, -1)];

        if (ate) {
          playCopySound();
          setFood(randomFood(nextSnake));
          const nextScore = nextSnake.length - 3;
          setBest((prevBest) => {
            const updated = Math.max(prevBest, nextScore);
            try {
              localStorage.setItem(SNAKE_BEST_KEY, String(updated));
            } catch {
              // ignore storage errors
            }
            return updated;
          });
        }

        return nextSnake;
      });
    }, 135);

    return () => window.clearInterval(id);
  }, [food, gameOver]);

  const snakeSet = new Set(snake.map((p) => `${p.x},${p.y}`));
  const headKey = `${snake[0].x},${snake[0].y}`;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between font-mono text-xs">
        <span>
          Score: <strong className="text-foreground">{score}</strong> · Best:{" "}
          <strong className="text-foreground">{best}</strong>
        </span>
        <button
          type="button"
          onClick={reset}
          className="text-muted-foreground hover:text-foreground inline-flex cursor-pointer items-center gap-1 rounded border px-2 py-0.5 text-[11px]"
        >
          <RotateCcw className="size-3" />
          Restart
        </button>
      </div>

      <div
        className="bg-muted/30 mx-auto grid aspect-square w-full max-w-[260px] gap-px rounded-lg border p-1.5"
        style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, idx) => {
          const x = idx % GRID_SIZE;
          const y = Math.floor(idx / GRID_SIZE);
          const key = `${x},${y}`;
          const isHead = key === headKey;
          const isSnake = snakeSet.has(key);
          const isFood = x === food.x && y === food.y;

          return (
            <div
              key={key}
              className={cn(
                "rounded-[2px]",
                isHead
                  ? "bg-emerald-500"
                  : isSnake
                    ? "bg-emerald-500/70"
                    : isFood
                      ? "bg-rose-500"
                      : "bg-background/50",
              )}
            />
          );
        })}
      </div>

      {gameOver && (
        <p className="text-center font-mono text-xs text-rose-500">
          Game over! Press Restart to play again.
        </p>
      )}

      {/* Mobile D-pad */}
      <div className="flex flex-col items-center gap-1 sm:hidden">
        <button
          type="button"
          aria-label="Move up"
          onClick={() => setDirection("UP")}
          className="bg-muted flex size-8 items-center justify-center rounded border"
        >
          <ArrowUp className="size-3.5" />
        </button>
        <div className="flex gap-1">
          <button
            type="button"
            aria-label="Move left"
            onClick={() => setDirection("LEFT")}
            className="bg-muted flex size-8 items-center justify-center rounded border"
          >
            <ArrowLeft className="size-3.5" />
          </button>
          <button
            type="button"
            aria-label="Move down"
            onClick={() => setDirection("DOWN")}
            className="bg-muted flex size-8 items-center justify-center rounded border"
          >
            <ArrowDown className="size-3.5" />
          </button>
          <button
            type="button"
            aria-label="Move right"
            onClick={() => setDirection("RIGHT")}
            className="bg-muted flex size-8 items-center justify-center rounded border"
          >
            <ArrowRight className="size-3.5" />
          </button>
        </div>
      </div>

      <p className="text-muted-foreground text-center font-mono text-[10px]">
        Use Arrow keys or WASD
      </p>
    </div>
  );
}

const TERMINAL_HELP =
  "Commands: help, whoami, neofetch, stack, socials, party, snake, clear, exit";

function MiniTerminal({
  onSwitchToSnake,
  onClose,
}: {
  onSwitchToSnake: () => void;
  onClose: () => void;
}) {
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<string[]>([
    "Swapnil OS v2.0 — type 'help' to see commands.",
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    setInput("");
    if (!cmd) return;

    const promptLine = `$ ${cmd}`;
    let output: string[] = [];

    switch (cmd) {
      case "help":
        output = [TERMINAL_HELP];
        break;
      case "whoami":
        output = [
          "Swapnil Mahadik — Full Stack Developer (Mumbai, India)",
          "Building scalable SaaS, Next.js, Node.js & AI products.",
        ];
        break;
      case "neofetch":
        output = [
          "OS: Portfolio 16.4 (Next.js App Router)",
          "Host: iamswapnil.com",
          "Shell: TypeScript + Tailwind v4",
          "Theme: Geist Mono / Paper Cut",
        ];
        break;
      case "stack":
        output = [
          "TypeScript, React, Next.js, Tailwind, Node.js, PostgreSQL, MongoDB, Redis, Docker, AWS",
        ];
        break;
      case "socials":
        output = [
          "GitHub: github.com/SwapnilMk | X: @Swapy_mk | Email: info@iamswapnil.com",
        ];
        break;
      case "party":
        window.dispatchEvent(new CustomEvent("swapnil:sticker-party"));
        output = ["Sticker party launched!"];
        break;
      case "snake":
        onSwitchToSnake();
        return;
      case "clear":
        setLines([]);
        return;
      case "exit":
        onClose();
        return;
      default:
        output = [`Command not found: ${cmd}. Try 'help'.`];
    }

    playCopySound();
    setLines((prev) => [...prev, promptLine, ...output]);
  };

  return (
    <div className="space-y-2">
      <div className="bg-muted/30 h-56 overflow-y-auto rounded-lg border p-3 font-mono text-xs leading-relaxed">
        {lines.map((line, i) => (
          <p
            key={`${i}-${line}`}
            className={cn(
              line.startsWith("$")
                ? "text-foreground font-semibold"
                : "text-muted-foreground",
            )}
          >
            {line}
          </p>
        ))}
        <div ref={endRef} />
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <span className="text-muted-foreground font-mono text-xs">
          swapnil:~$
        </span>
        <input
          type="text"
          autoFocus
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="type 'help'..."
          className="bg-background focus:border-primary h-8 flex-1 rounded-md border px-2.5 font-mono text-xs outline-none"
        />
      </form>
    </div>
  );
}

export function FunArcadeModal() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<ArcadeMode>("terminal");

  useEffect(() => {
    const onOpenArcade = (e: Event) => {
      const detail = (e as CustomEvent<{ mode?: ArcadeMode }>).detail;
      setMode(detail?.mode ?? "terminal");
      setOpen(true);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target as HTMLElement).isContentEditable
      ) {
        if (e.key === "Escape" && open) setOpen(false);
        return;
      }

      if (e.key === "Escape" && open) {
        setOpen(false);
        return;
      }

      if (e.key === "~" || (e.key === "`" && !e.metaKey && !e.ctrlKey)) {
        e.preventDefault();
        setMode("terminal");
        setOpen((prev) => !prev);
      }
    };

    window.addEventListener("swapnil:open-arcade", onOpenArcade);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("swapnil:open-arcade", onOpenArcade);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={mode === "snake" ? "Mini Snake" : "Mini Terminal"}
      className="fixed inset-0 z-[75] flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="bg-background w-full max-w-md rounded-xl border p-4 shadow-xl">
        <div className="mb-3 flex items-center justify-between border-b pb-2.5">
          <div className="flex items-center gap-2">
            {mode === "snake" ? (
              <PortfolioSticker name="snake" size={20} />
            ) : (
              <Terminal className="size-4" />
            )}
            <span className="font-mono text-xs font-semibold">
              {mode === "snake" ? "Mini Snake" : "Mini Terminal"}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                setMode((m) => (m === "snake" ? "terminal" : "snake"))
              }
              className="text-muted-foreground hover:text-foreground cursor-pointer rounded border px-2 py-0.5 font-mono text-[10px]"
            >
              {mode === "snake" ? "Terminal" : "Snake"}
            </button>
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="text-muted-foreground hover:text-foreground cursor-pointer rounded p-1"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        {mode === "snake" ? (
          <MiniSnakeGame />
        ) : (
          <MiniTerminal
            onSwitchToSnake={() => setMode("snake")}
            onClose={() => setOpen(false)}
          />
        )}
      </div>
    </div>
  );
}
