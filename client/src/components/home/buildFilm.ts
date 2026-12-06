/**
 * Which hero film the homepage plays: the AI time-lapse ("ai") or the Artlist edit ("art").
 * Default is DEFAULT_FILM. A preview link can force one with ?film=ai|art, and ?compare shows a switch.
 */
import { useEffect, useState } from "react";

export type FilmKey = "ai" | "art";
export const DEFAULT_FILM: FilmKey = "ai";

export const FILMS: Record<FilmKey, { label: string; credit: string; d: number; m: number; path: string }> = {
  ai: { label: "AI film", credit: "Film: AI illustration, not a client job", d: 106, m: 106, path: "/film/build-ai/" },
  art: { label: "Artlist edit", credit: "Film: licensed stock, edited by WDG", d: 135, m: 135, path: "/film/build-art/" },
};

const EVT = "wdg-film";
let current: FilmKey | null = null;

function fromUrl(): FilmKey {
  if (typeof window === "undefined") return DEFAULT_FILM;
  const v = new URLSearchParams(window.location.search).get("film");
  return v === "art" || v === "ai" ? v : DEFAULT_FILM;
}

export function getFilm(): FilmKey {
  if (!current) current = fromUrl();
  return current;
}

export function setFilm(k: FilmKey) {
  current = k;
  window.dispatchEvent(new Event(EVT));
}

export function useFilm(): FilmKey {
  const [k, setK] = useState<FilmKey>(getFilm);
  useEffect(() => {
    const on = () => setK(getFilm());
    window.addEventListener(EVT, on);
    return () => window.removeEventListener(EVT, on);
  }, []);
  return k;
}

export const showCompare = () =>
  typeof window !== "undefined" && new URLSearchParams(window.location.search).has("compare");

export const frameUrl = (k: FilmKey, set: "d" | "m", i: number) =>
  `${FILMS[k].path}${set}/${String(i + 1).padStart(3, "0")}.webp`;
