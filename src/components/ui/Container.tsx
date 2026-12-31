import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
  size = "6xl",
}: {
  children: ReactNode;
  className?: string;
  size?: "6xl" | "7xl";
}) {
  const max =
    size === "7xl" ? "max-w-[1320px] px-5 sm:px-10" : "max-w-6xl px-5 sm:px-8";
  return (
    <div className={`${max} mx-auto ${className}`.trim()}>
      {children}
    </div>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-base font-medium text-brass-dark">{children}</p>
  );
}
