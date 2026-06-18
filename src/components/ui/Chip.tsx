import { type HTMLAttributes } from "react";

type ChipProps = HTMLAttributes<HTMLSpanElement> & {
  accent?: string;
};

export function Chip({ className = "", style, accent, children, ...props }: ChipProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border-2 border-border-black bg-white px-3 py-1 text-xs font-bold uppercase tracking-wide shadow-brutal-sm ${className}`}
      style={{ backgroundColor: accent, ...style }}
      {...props}
    >
      {children}
    </span>
  );
}
