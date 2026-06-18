import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { profile } from "@/content/profile";

export function Hero() {
  return (
    <section className="border-b-[3px] border-border-black bg-accent-blue px-6 py-20 sm:px-10">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-5">
          <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl">
            {profile.name}
          </h1>
          <p className="text-xl font-bold uppercase tracking-wide sm:text-2xl">
            {profile.title}
          </p>
          <p className="max-w-xl text-base font-medium leading-relaxed sm:text-lg">
            {profile.summary}
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Button href="#projects">View Projects</Button>
            <Button href="#contact" variant="outline">
              Contact Me
            </Button>
          </div>
        </div>
        <div className="flex h-40 w-40 flex-shrink-0 items-center justify-center rounded-md border-[3px] border-border-black bg-accent-yellow text-5xl font-black shadow-brutal-lg sm:h-48 sm:w-48">
          {profile.initials}
        </div>
      </div>
    </section>
  );
}
