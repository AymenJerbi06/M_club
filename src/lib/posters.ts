import { useEffect } from "react";
type Shot = { film?: string; wide?: string; photo?: string };

/** Once the page is quiet, brings the first pictures of the other choices: a change never opens on an empty frame. */
export function usePosters(list: Shot[]) {
  useEffect(() => {
    if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
    let id = 0; const small = matchMedia("(max-width: 759px)").matches;
    const get = () => list.forEach((x) => { const film = small ? x.film : x.wide ?? x.film; new Image().src = film ? `/film/${film}.webp` : `/photo/${x.photo}.webp`; });
    const start = () => { id = window.setTimeout(get, 900); };
    if (document.readyState === "complete") start(); else addEventListener("load", start, { once: true });
    return () => { clearTimeout(id); removeEventListener("load", start); };
  }, [list]);
}
