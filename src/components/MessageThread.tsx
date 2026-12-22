import type { Thread } from "@/lib/problems";

/**
 * A made-up callback, message by message. Anything that touches the builder's
 * phone gets the dark tag, so the reader can see at a glance how much of the
 * thread runs through him. Always labelled as an example.
 */
export function MessageThread({ thread }: { thread: Thread }) {
  return (
    <figure className="overflow-hidden rounded-[6px] border border-drywall bg-white">
      <figcaption className="flex items-baseline justify-between gap-4 border-b border-drywall px-5 py-4">
        <span className="font-display text-lg font-semibold text-slate-900">
          {thread.title}
        </span>
        <span className="shrink-0 text-sm text-slate-500">Example</span>
      </figcaption>
      <ol className="divide-y divide-drywall">
        {thread.lines.map((line) => (
          <li key={line.when + line.from} className="px-5 py-3.5">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-500">
              <Name value={line.from} />
              <span>to</span>
              <Name value={line.to} />
              <span className="ml-auto tabular-nums">{line.when}</span>
            </p>
            <p
              className={`mt-1.5 text-base leading-snug ${
                line.action ? "text-slate-600" : "text-slate-900"
              }`}
            >
              {line.action ? line.text : `“${line.text}”`}
            </p>
          </li>
        ))}
      </ol>
      <p className="bg-ink px-5 py-4 text-base font-medium text-paper">
        {thread.total}
      </p>
    </figure>
  );
}

function Name({ value }: { value: string }) {
  return value === "You" ? (
    <span className="rounded-[4px] bg-ink px-1.5 py-0.5 text-xs font-semibold text-paper">
      You
    </span>
  ) : (
    <span className="font-medium text-slate-700">{value}</span>
  );
}
