import { Fragment } from "react";

/**
 * Replies are short plain text (the system prompt forbids markdown links), so a
 * full markdown renderer isn't needed. This handles paragraphs and **bold** only,
 * which keeps syntax highlighters and diagram libraries out of the bundle.
 */
export function PlainReply({ text }: { text: string }) {
  return (
    <div className="space-y-2 text-sm leading-relaxed">
      {text
        .split(/\n{2,}/)
        .filter(Boolean)
        .map((para, i) => (
          <p key={i} className="whitespace-pre-wrap">
            {para
              .split(/(\*\*[^*]+\*\*)/g)
              .map((chunk, j) =>
                chunk.startsWith("**") && chunk.endsWith("**") ? (
                  <strong key={j}>{chunk.slice(2, -2)}</strong>
                ) : (
                  <Fragment key={j}>{chunk}</Fragment>
                ),
              )}
          </p>
        ))}
    </div>
  );
}
