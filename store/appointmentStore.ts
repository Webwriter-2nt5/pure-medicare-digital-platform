"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface BookingDraft {
  name: string;
  phone: string;
  treatment: string;
  date: string;
  time: string;
  notes: string;
}

interface AppointmentState {
  draft: BookingDraft;
  updateDraft: (data: Partial<BookingDraft>) => void;
  clearDraft: () => void;
}

const initialDraft: BookingDraft = {
  name: "",
  phone: "",
  treatment: "",
  date: "",
  time: "",
  notes: "",
};

export const useAppointmentStore = create<AppointmentState>()(
  persist(
    (set) => ({
      draft: initialDraft,
      updateDraft: (data) =>
        set((state) => ({ draft: { ...state.draft, ...data } })),
      clearDraft: () => set({ draft: initialDraft }),
    }),
    {
      name: "booking-draft",
    }
  )
);
