/*
  Listing text is often pasted from WhatsApp, with *bold* titles and "*", "-" or emoji bullets.
  This tidies how it shows; the saved text is not changed.
*/

const BULLET = /^\s*(?:(?:[-•]|\*(?=\s))\s*|\p{Extended_Pictographic}️?\s*)/u;

export const plainItem = (line: string) => line.replace(BULLET, "").trim() || line;

type Block = { kind: "text" | "title" | "list"; lines: string[] };

function parse(text: string): Block[] {
  const blocks: Block[] = [];
  let gap = true;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) {
      gap = true;
      continue;
    }
    const title = /^\*([^*]+)\*:?$/.exec(line);
    const kind = title ? "title" : BULLET.test(line) ? "list" : "text";
    const value = title ? title[1].trim() : kind === "list" ? plainItem(line) : line.replace(/^\*(?=\S)|(?<=\S)\*$/g, "");
    const last = blocks[blocks.length - 1];
    if (last && last.kind === kind && kind !== "title" && (kind === "list" || !gap)) last.lines.push(value);
    else blocks.push({ kind, lines: [value] });
    gap = false;
  }
  return blocks;
}

export default function RichText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`max-w-prose space-y-3 ${className}`}>
      {parse(text).map((b, i) =>
        b.kind === "list" ? (
          <ul key={i} className="list-disc space-y-1 pl-5 marker:text-muted">
            {b.lines.map((l, n) => (
              <li key={n}>{l}</li>
            ))}
          </ul>
        ) : b.kind === "title" ? (
          <p key={i} className="pt-1 tracking-wide">
            <strong className="font-medium">{b.lines[0]}</strong>
          </p>
        ) : (
          <p key={i} className="whitespace-pre-line">{b.lines.join("\n")}</p>
        )
      )}
    </div>
  );
}
