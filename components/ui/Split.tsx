/**
 * Letter-by-letter flip-in (replicates the original GSAP SplitText effect).
 * Each word becomes an inline-block, each letter an inline-block that starts
 * at rotateY(46deg)/opacity 0 and settles when the nearest `group/split`
 * ancestor receives `data-inview` (set by RevealObserver).
 *
 * Usage: <h2 data-reveal className="group/split"><Split text="Our Work" /></h2>
 */
export default function Split({
  text,
  offset = 0,
  stagger = 0.027,
}: {
  text: string;
  /** letter index to start counting from (for multi-part headings) */
  offset?: number;
  stagger?: number;
}) {
  let i = offset;
  // Words break on whitespace and after hyphens (like GSAP SplitText).
  const tokens = text.split(/([ \t\n]+|(?<=-)(?=[^ \t\n]))/);
  return (
    <>
      <span className="sr-only">{text}</span>
      {tokens.map((tok, t) =>
        tok === "" ? null : /^[ \t\n]+$/.test(tok) ? (
          tok
        ) : (
          <span key={t} aria-hidden="true" className="relative inline-block">
            {Array.from(tok).map((ch, c) => (
              <span
                key={c}
                className="relative inline-block opacity-0 [transform:rotateY(46deg)] transition-[opacity,transform] duration-900 ease-linear group-data-[inview]/split:opacity-100 group-data-[inview]/split:[transform:none]"
                style={{ transitionDelay: `${(i++ * stagger).toFixed(3)}s` }}
              >
                {ch}
              </span>
            ))}
          </span>
        ),
      )}
    </>
  );
}
