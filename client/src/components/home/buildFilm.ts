/**
 * The homepage hero film: licensed Artlist stock, cut by WDG (empty warehouse → studio set-up →
 * lights on → filming on location → a shop on camera). Frames live in /film/build-art/{d,m}/.
 * d = landscape frames for wide screens, m = portrait frames for phones.
 */
export const FILM = { credit: "Film: licensed stock, edited by WDG", d: 135, m: 135, path: "/film/build-art/" };

export const frameUrl = (set: "d" | "m", i: number) => `${FILM.path}${set}/${String(i + 1).padStart(3, "0")}.webp`;
