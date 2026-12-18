export interface GuestbookEntry {
  id: string;
  author: string;
  message: string;
  date: string;
  likes: number;
  pinned?: boolean;
}

export const initialGuestbookEntries: GuestbookEntry[] = [
  {
    id: "gb-1",
    author: "Swapnil Mahadik",
    message:
      "Welcome to my corner of the internet! Feel free to leave a note, feedback on any project, or just say hi.",
    date: "Dec 2026",
    likes: 12,
    pinned: true,
  },
  {
    id: "gb-2",
    author: "Aarav K.",
    message:
      "Really clean portfolio! Loved checking out the EGC Workforce Core biometric auth architecture.",
    date: "Dec 2026",
    likes: 7,
  },
  {
    id: "gb-3",
    author: "Rohan S.",
    message:
      "MirrorMind is such a cool concept. The Stoic Mentor persona is my favorite.",
    date: "Nov 2026",
    likes: 5,
  },
  {
    id: "gb-4",
    author: "Priya M.",
    message:
      "Great attention to UI detail and smooth dark mode. Keep shipping!",
    date: "Nov 2026",
    likes: 4,
  },
];

