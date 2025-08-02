import { atom } from "jotai";
import { User, Service, Reservation } from "@/types";

export const userAtom = atom<User | null>(null);

export const selectedServiceAtom = atom<Service | null>(null);

export const selectedDateAtom = atom<string | null>(null);

export const selectedTimeAtom = atom<string | null>(null);

export const cartAtom = atom<Reservation[]>([]);
