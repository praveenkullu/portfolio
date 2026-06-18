import { type HTMLAttributes } from "react";

type SectionProps = HTMLAttributes<HTMLElement> & {
  id?: string;
  heading: string;
  accent: string;
};

export function Section({ id, heading, accent, className = "", children, ...props }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-20 border-b-[3px] border-border-black py-16 px-6 sm:px-10 ${className}`} {...props}>
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-8 inline-block -rotate-1 rounded-md border-[3px] border-border-black px-4 py-1.5 text-2xl font-black uppercase tracking-tight shadow-brutal sm:text-3xl" style={{ backgroundColor: accent }}>
          {heading}
        </h2>
        {children}
      </div>
    </section>
  );
}
