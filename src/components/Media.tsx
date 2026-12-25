import Film from "./Film";
/** A film if there is one, else a photo. "wide" names a landscape film for computer screens, where a phone film would be blurred. */
export default function Media({ film, photo, wide, alt = "", className = "", when = true }: { film?: string; photo?: string; wide?: string; alt?: string; className?: string; when?: boolean }) {
  const small = wide ? `${className} tall-only` : className;
  return (
    <>
      {wide && <Film key={wide} name={wide} alt={alt} className={`${className} wide-only`} when={when} />}
      {film ? <Film key={film} name={film} alt={wide ? "" : alt} className={small} when={when} /> : <img className={`film ${small}`} src={`/photo/${photo}.webp`} alt={wide ? "" : alt} loading="lazy" decoding="async" />}
    </>
  );
}
