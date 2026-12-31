import { CheckCircle2, Wrench, Receipt } from "lucide-react";
import { warrantyVsBillable } from "@/lib/content";

/** What's warranty and what's billable, side by side. */
export function WarrantyVsBillable({ className = "" }: { className?: string }) {
  const { warranty, billable } = warrantyVsBillable;
  const columns = [
    { ...warranty, icon: Wrench, tone: "text-tape" },
    { ...billable, icon: Receipt, tone: "text-brass-dark" },
  ];
  return (
    <div
      className={`overflow-hidden rounded-[6px] border border-drywall bg-white shadow-xl shadow-ink/5 ${className}`.trim()}
    >
      <div className="grid divide-y divide-drywall sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        {columns.map((col) => (
          <div key={col.title} className="p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <col.icon className={`h-5 w-5 ${col.tone}`} aria-hidden="true" />
              <h3 className="text-lg font-semibold text-ink">{col.title}</h3>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              {col.lede}
            </p>
            <ul className="mt-4 space-y-2">
              {col.items.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-tape"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-drywall pt-3 text-xs font-medium text-slate-600">
              {col.foot}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
