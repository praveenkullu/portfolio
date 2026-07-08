import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Section } from "@/components/ui/Section";
import { profile } from "@/content/profile";

export function About() {
  return (
    <Section id="about" heading="About" accent="var(--accent-lime)">
      <div className="grid gap-8 sm:grid-cols-2">
        <p className="text-base font-medium leading-relaxed sm:text-lg">
          {profile.summary}
        </p>

        <Card>
          <h3 className="mb-4 text-lg font-black uppercase tracking-wide">
            Education
          </h3>
          <div className="flex flex-col gap-4">
            {profile.education.map((entry) => (
              <div key={entry.degree}>
                <p className="font-bold">{entry.degree}</p>
                <p className="text-sm font-medium">{entry.institution}</p>
                <p className="text-sm font-bold text-black/70">{entry.period}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* <div className="mt-8">
        <h3 className="mb-3 text-lg font-black uppercase tracking-wide">
          MS Coursework
        </h3>
        <div className="flex flex-wrap gap-3">
          {profile.coursework.map((course) => (
            <Chip key={course} accent="var(--accent-lime)">
              {course}
            </Chip>
          ))}
        </div>
      </div> */}
    </Section>
  );
}
