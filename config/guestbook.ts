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
];
