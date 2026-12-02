import type { Plan } from "./plan";
export type Client = { id: string; name: string; email: string; phone: string; goal: string; startedOn: string };
export type Note = { id: string; clientId: string; date: string; title: string; body: string };
export type User = { id: string; name: string; email: string; plan: Plan; clients: number; joined: string; role: "coach" | "admin" };

export const currentUser = { name: "Amina Rahal", email: "amina@example.com" };

export const initialClients: Client[] = [
  { id: "c1", name: "Sofia Martins", email: "sofia@example.com", phone: "+1 555 0142", goal: "Career change into UX design", startedOn: "2026-09-04" },
  { id: "c2", name: "Daniel Okafor", email: "daniel@example.com", phone: "+1 555 0187", goal: "Better work–life balance", startedOn: "2026-10-12" },
];

export const initialNotes: Note[] = [
  { id: "n1", clientId: "c1", date: "2026-11-28", title: "Portfolio review", body: "Reviewed two case studies. Sofia feels more confident. Next: reach out to 3 designers for informational chats." },
  { id: "n2", clientId: "c1", date: "2026-11-14", title: "Values exercise", body: "Top values: creativity, autonomy, learning. Linked these to her UX goal." },
  { id: "n3", clientId: "c2", date: "2026-11-25", title: "Evening boundaries", body: "Agreed on no email after 7pm for two weeks. Track energy levels daily." },
];

export const mockUsers: User[] = [
  { id: "u1", name: "Amina Rahal", email: "amina@example.com", plan: "free", clients: 2, joined: "2026-08-30", role: "admin" },
  { id: "u2", name: "Lucas Bernard", email: "lucas@example.com", plan: "pro", clients: 14, joined: "2026-07-11", role: "coach" },
  { id: "u3", name: "Priya Shah", email: "priya@example.com", plan: "pro", clients: 9, joined: "2026-09-19", role: "coach" },
  { id: "u4", name: "Tom Keller", email: "tom@example.com", plan: "free", clients: 3, joined: "2026-10-02", role: "coach" },
  { id: "u5", name: "Grace Lee", email: "grace@example.com", plan: "free", clients: 1, joined: "2026-11-21", role: "coach" },
];
