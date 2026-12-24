"use client";

import { useMusic } from "@/components/shared/music-provider";
import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import {
  FolderOpen,
  Home,
  Layers,
  Link,
  MessageSquareQuote,
  Monitor,
  Moon,
  Sparkles,
  Sun,
} from "@/components/shared/site-icons";
import { Calendar, Music } from "lucide-react";
import { useTheme } from "next-themes";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { FaGithub } from "react-icons/fa6";

import {
  CommandPalette,
  type CommandPaletteGroup,
  type CommandPaletteItem,
  type CommandPalettePage,
} from "@/components/ui/command-palette";
import projectFavicons from "@/config/project-favicons.generated.json";
import { projectsConfig } from "@/config/projects";
import { bannerClientConfig, siteUrl } from "@/config/site-client";
import type { Project } from "@/config/types";
import {
  isUiSoundMuted,
  playCopySound,
  setUiSoundMuted,
} from "@/lib/copy-sound";
import { cn } from "@/lib/utils";

const faviconByProject = new Map(Object.entries(projectFavicons));

function ProjectIcon({
  src,
  tone,
}: {
  src?: string;
  tone?: Project["faviconTone"];
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <FolderOpen aria-hidden className="size-4" />;
  }

  return (
    <Image
      src={src}
      alt=""
      width={16}
      height={16}
      className={cn(
        "size-4 rounded-sm object-contain",
        tone === "dark" && "dark:invert",
        tone === "light" && "invert dark:invert-0",
      )}
      unoptimized
      onError={() => setFailed(true)}
    />
  );
}

/**
 * The site-wide command palette, mounted once in the header.
 */
export function SiteCommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const { setTheme } = useTheme();
  const { isPlaying, togglePlay, track, playbackRate, cyclePlaybackRate } =
    useMusic();
  const [uiMuted, setUiMuted] = useState(() => isUiSoundMuted());

  const groups = useMemo<CommandPaletteGroup[]>(() => {
    const go = (href: string) => () => router.push(href);

    const projectItems: CommandPaletteItem[] = projectsConfig
      .filter((p) => p.enabled !== false)
      .map((project) => ({
        id: `project-${project.id}`,
        label: project.title,
        icon: (
          <ProjectIcon
            src={faviconByProject.get(project.id)}
            tone={project.faviconTone}
          />
        ),
        keywords: ["project", "case study", project.category, project.id],
        onSelect: go(`/project/${project.id}`),
      }));

    return [
      {
        label: "Navigate",
        items: [
          {
            id: "go-home",
            label: "Home",
            icon: <Home className="size-4" />,
            keywords: ["landing", "start", "top"],
            onSelect: go("/"),
          },
          {
            id: "go-about",
            label: "About",
            icon: <Sparkles className="size-4" />,
            keywords: ["about", "bio", "principles", "story"],
            onSelect: go("/about"),
          },
          {
            id: "go-projects",
            label: "All Works & Projects",
            icon: <Layers className="size-4" />,
            keywords: ["work", "projects", "portfolio", "all"],
            onSelect: go("/projects"),
          },
          {
            id: "go-certifications",
            label: "All Certifications",
            icon: <Sparkles className="size-4" />,
            keywords: ["certifications", "certificates", "credentials"],
            onSelect: go("/certifications"),
          },
          {
            id: "go-books",
            label: "Bookshelf",
            icon: <Sparkles className="size-4" />,
            keywords: ["books", "bookshelf", "reading"],
            onSelect: go("/books"),
          },
          {
            id: "go-favourites",
            label: "Favourites",
            icon: <Sparkles className="size-4" />,
            keywords: ["favourites", "movies", "series", "songs"],
            onSelect: go("/favourites"),
          },
          {
            id: "go-uses",
            label: "Uses & Setup",
            icon: <Monitor className="size-4" />,
            keywords: ["uses", "setup", "gear", "editor", "tools"],
            onSelect: go("/uses"),
          },
          {
            id: "go-experience",
            label: "Experience",
            icon: <MessageSquareQuote className="size-4" />,
            keywords: ["experience", "career", "jobs", "education"],
            onSelect: go("/#experience"),
          },
          {
            id: "go-skills",
            label: "Tech Stack",
            icon: <Sparkles className="size-4" />,
            keywords: ["skills", "stack", "tech"],
            onSelect: go("/#skills"),
          },
          {
            id: "go-blog",
            label: "Blog",
            icon: <FolderOpen className="size-4" />,
            keywords: ["blog", "articles", "writing", "notes"],
            onSelect: go("/blog"),
          },
          {
            id: "go-guestbook",
            label: "Guestbook",
            icon: <MessageSquareQuote className="size-4" />,
            keywords: ["guestbook", "notes", "comments"],
            onSelect: go("/guestbook"),
          },
          {
            id: "go-insights",
            label: "Insights",
            icon: <Sparkles className="size-4" />,
            keywords: ["insights", "analytics", "visitors", "views"],
            onSelect: go("/#insights"),
          },
          {
            id: "go-contact",
            label: "Let's talk",
            icon: <MessageSquareQuote className="size-4" />,
            keywords: ["contact", "email", "hire", "message"],
            onSelect: go("/#contact"),
          },
          {
            id: "go-resume",
            label: "Resume",
            icon: <Layers className="size-4" />,
            keywords: ["resume", "cv", "pdf"],
            onSelect: go("/resume"),
          },
        ],
      },
      { label: "Projects", items: projectItems },
      {
        label: "Actions",
        items: [
          {
            id: "book-call",
            label: "Book 15-min call (Cal.com)",
            icon: <Calendar className="size-4" />,
            badge: "external",
            keywords: ["cal", "call", "meeting", "schedule", "book"],
            onSelect: () =>
              window.open("https://cal.com/swapnilmk/15min", "_blank"),
          },
          {
            id: "toggle-music",
            label: isPlaying ? "Pause music" : "Play music",
            icon: <Music className="size-4" />,
            keywords: ["music", "play", "pause", "audio", "song"],
            onSelect: () => {
              if (track?.src) togglePlay();
            },
          },
          {
            id: "open-github",
            label: "Open GitHub",
            icon: <FaGithub className="size-4" />,
            badge: "external",
            keywords: ["repo", "source", "repository", "code"],
            onSelect: () =>
              window.open(bannerClientConfig.openSourceUrl, "_blank"),
          },
          {
            id: "copy-url",
            label: "Copy site URL",
            icon: <Link className="size-4" />,
            keywords: ["link", "share", "address", "copy"],
            onSelect: () => {
              navigator.clipboard
                ?.writeText(siteUrl)
                .then(() => playCopySound())
                .catch(() => {});
            },
          },
          {
            id: "surprise-project",
            label: "Surprise me (random project)",
            icon: <Sparkles className="size-4" />,
            keywords: ["random", "surprise", "shuffle", "project", "lucky"],
            onSelect: () => {
              const enabled = projectsConfig.filter((p) => p.enabled !== false);
              if (enabled.length === 0) return;
              const pick = enabled[Math.floor(Math.random() * enabled.length)];
              router.push(`/project/${pick.id}`);
            },
          },
          {
            id: "sticker-party",
            label: "Trigger sticker party",
            icon: <PortfolioSticker name="sparkles" size={18} />,
            keywords: ["konami", "sticker", "party", "confetti", "fun"],
            onSelect: () => {
              window.dispatchEvent(new CustomEvent("swapnil:sticker-party"));
            },
          },
          {
            id: "cycle-speed",
            label: `Music speed: ${playbackRate}× (cycle)`,
            icon: <Music className="size-4" />,
            keywords: ["speed", "lofi", "rate", "music", "tempo"],
            onSelect: () => cyclePlaybackRate(),
          },
          {
            id: "play-snake",
            label: "Play Mini Snake",
            icon: <PortfolioSticker name="snake" size={18} />,
            keywords: ["snake", "game", "arcade", "play", "fun"],
            onSelect: () => {
              onOpenChange(false);
              window.dispatchEvent(
                new CustomEvent("swapnil:open-arcade", {
                  detail: { mode: "snake" },
                }),
              );
            },
          },
          {
            id: "open-terminal",
            label: "Open Mini Terminal (~)",
            icon: <PortfolioSticker name="terminal" size={18} />,
            keywords: ["terminal", "cli", "shell", "whoami", "neofetch"],
            onSelect: () => {
              onOpenChange(false);
              window.dispatchEvent(
                new CustomEvent("swapnil:open-arcade", {
                  detail: { mode: "terminal" },
                }),
              );
            },
          },
          {
            id: "toggle-ui-sound",
            label: uiMuted ? "Unmute UI sounds" : "Mute UI sounds",
            icon: <Sparkles className="size-4" />,
            keywords: ["sound", "audio", "mute", "unmute", "sfx"],
            onSelect: () => {
              const next = !uiMuted;
              setUiSoundMuted(next);
              setUiMuted(next);
            },
          },
          {
            id: "change-theme",
            label: "Change theme…",
            icon: <PortfolioSticker name="command" size={18} />,
            keywords: ["dark", "light", "system", "appearance", "mode"],
            page: "theme",
          },
        ],
      },
    ];
  }, [
    router,
    isPlaying,
    togglePlay,
    track?.src,
    playbackRate,
    cyclePlaybackRate,
    uiMuted,
    onOpenChange,
  ]);

  const pages = useMemo<CommandPalettePage[]>(
    () => [
      {
        id: "theme",
        label: "Theme",
        placeholder: "Search themes…",
        items: [
          {
            id: "theme-light",
            label: "Light",
            icon: <Sun className="size-4" />,
            onSelect: () => setTheme("light"),
          },
          {
            id: "theme-dark",
            label: "Dark",
            icon: <Moon className="size-4" />,
            onSelect: () => setTheme("dark"),
          },
          {
            id: "theme-system",
            label: "System",
            icon: <Monitor className="size-4" />,
            onSelect: () => setTheme("system"),
          },
        ],
      },
    ],
    [setTheme],
  );

  return (
    <CommandPalette
      groups={groups}
      pages={pages}
      open={open}
      onOpenChange={onOpenChange}
      recents
      hotkey={false}
    />
  );
}
