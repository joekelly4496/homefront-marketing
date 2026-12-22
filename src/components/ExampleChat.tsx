import type { Chat } from "@/lib/problems";

/**
 * A made-up callback shown as a text conversation: received on the left, sent
 * on the right in ink. Always labelled as an example, never a real customer.
 */
export function ExampleChat({ chat }: { chat: Chat }) {
  return (
    <figure className="overflow-hidden rounded-[6px] border border-drywall bg-white">
      <figcaption className="flex items-baseline justify-between gap-4 border-b border-drywall px-5 py-4">
        <span className="font-display text-lg font-semibold text-slate-900">
          {chat.title}
        </span>
        <span className="shrink-0 text-sm text-slate-500">Example</span>
      </figcaption>
      <ol className="space-y-3 px-4 py-5 sm:px-5">
        {chat.lines.map((line, i) => {
          if (line.kind === "time") {
            return (
              <li
                key={i}
                className="pt-2 text-center text-sm text-slate-500 first:pt-0"
              >
                {line.text}
              </li>
            );
          }
          if (line.kind === "status") {
            return (
              <li key={i} className="flex justify-center">
                <span className="rounded-[6px] border border-brass px-4 py-2 text-base font-semibold text-ink">
                  {line.text}
                </span>
              </li>
            );
          }
          return (
            <li
              key={i}
              className={`flex flex-col ${line.right ? "items-end" : "items-start"}`}
            >
              <span className="mb-1 px-1 text-sm text-slate-500">
                {line.to ? `${line.from} to ${line.to}` : line.from}
              </span>
              <span
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-lg leading-snug ${
                  line.right
                    ? "rounded-br-[4px] bg-ink text-paper"
                    : "rounded-bl-[4px] bg-drywall text-ink"
                }`}
              >
                {line.text}
              </span>
            </li>
          );
        })}
      </ol>
      <p className="border-t border-drywall px-5 py-4 text-lg font-semibold text-slate-900">
        {chat.total}
      </p>
    </figure>
  );
}
