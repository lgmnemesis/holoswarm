import { create } from "zustand";

export type WaitlistStatus = "idle" | "pending" | "ok" | "dup" | "err" | "fail";

type WaitlistUi = {
  status: WaitlistStatus;
  count: number | null;
  setStatus: (status: WaitlistStatus) => void;
  setCount: (count: number) => void;
};

export const useWaitlistUi = create<WaitlistUi>((set) => ({
  status: "idle",
  count: null,
  setStatus: (status) => set({ status }),
  setCount: (count) => set({ count }),
}));
