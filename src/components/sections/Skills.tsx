import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Section } from "@/components/ui/Section";
import { skills } from "@/content/skills";

export function Skills() {
  return (
    <Section id="skills" heading="Skills" accent="var(--accent-orange)">
      <div className="grid gap-6 sm:grid-cols-2">
        {skills.map((group) => (
          <Card key={group.category}>
            <h3 className="mb-4 text-lg font-black uppercase tracking-wide">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Chip key={item} accent="var(--accent-orange)">
                  {item}
                </Chip>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
