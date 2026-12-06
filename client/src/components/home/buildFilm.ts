/**
 * The homepage hero film: licensed Artlist stock, cut by WDG in four parts that each keep their own style:
 * first light on a Cotswold high street (dissolves) → from the air (zooms) → up close (hard cuts) → screen to street (slides).
 * Frames live in /film/hero/{d,m}/ (d = landscape for wide screens, m = portrait for phones).
 * The Empty / Open slider uses its own two stills in /film/build-art/.
 */
export const FILM = { credit: "Licensed stock footage edited by WDG, not a client job", d: 126, m: 126, path: "/film/hero/" };
export const SLIDER = "/film/build-art/";

export const frameUrl = (set: "d" | "m", i: number) => `${FILM.path}${set}/${String(i + 1).padStart(3, "0")}.webp`;
