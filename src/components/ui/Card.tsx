import { type HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  accent?: string;
};

export function Card({ className = "", style, accent, children, ...props }: CardProps) {
  return (
    <div
      className={`rounded-md border-[3px] border-border-black bg-white p-6 shadow-brutal transition-transform hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-brutal-sm ${className}`}
      style={{ backgroundColor: accent, ...style }}
      {...props}
    >
      {children}
    </div>
  );
}
