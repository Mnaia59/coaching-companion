import { createContext, useContext, useState, type ReactNode } from "react";
import { initialClients, initialNotes, type Client, type Note } from "./mock-data";
import type { Plan } from "./plan";

type Store = {
  plan: Plan;
  setPlan: (p: Plan) => void;
  clients: Client[];
  notes: Note[];
  addClient: (c: Omit<Client, "id" | "startedOn">) => void;
  addNote: (n: Omit<Note, "id" | "date">) => void;
};
const Ctx = createContext<Store | null>(null);
let seq = 100;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [plan, setPlan] = useState<Plan>("free");
  const [clients, setClients] = useState(initialClients);
  const [notes, setNotes] = useState(initialNotes);
  const today = () => new Date().toISOString().slice(0, 10);
  return (
    <Ctx.Provider
      value={{
        plan, setPlan, clients, notes,
        addClient: (c) => setClients((l) => [...l, { ...c, id: `c${++seq}`, startedOn: today() }]),
        addNote: (n) => setNotes((l) => [{ ...n, id: `n${++seq}`, date: today() }, ...l]),
      }}
    >
      {children}
    </Ctx.Provider>
  );
}
export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore outside StoreProvider");
  return s;
}
