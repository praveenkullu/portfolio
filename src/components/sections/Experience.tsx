import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { experience } from "@/content/experience";

export function Experience() {
  return (
    <Section id="experience" heading="Experience" accent="var(--accent-pink)">
      <div className="flex flex-col gap-6">
        {experience.map((job) => (
          <Card key={job.company}>
            <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-xl font-black">
                {job.role} · {job.company}
              </h3>
              <p className="text-sm font-bold uppercase tracking-wide text-black/70">
                {job.start} – {job.end}
              </p>
            </div>
            <ul className="flex flex-col gap-2 text-base font-medium leading-relaxed">
              {job.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2">
                  <span className="font-black">▸</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}
