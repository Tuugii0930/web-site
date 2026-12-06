import type { Dictionary, Locale } from "@/types";
import { mn } from "./mn";
import { en } from "./en";

export const DEFAULT_LOCALE: Locale = "mn";
export const LOCALE_STORAGE_KEY = "ch-locale";
export const LOCALES: Locale[] = ["mn", "en"];

export const dictionaries: Record<Locale, Dictionary> = { mn, en };
