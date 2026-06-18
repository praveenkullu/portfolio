import { Button } from "@/components/ui/Button";
import { profile } from "@/content/profile";

export function Contact() {
  return (
    <footer id="contact" className="bg-accent-blue px-6 py-16 sm:px-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <h2 className="inline-block w-fit -rotate-1 rounded-md border-[3px] border-border-black bg-white px-4 py-1.5 text-2xl font-black uppercase tracking-tight shadow-brutal sm:text-3xl">
          Contact
        </h2>

        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-6">
          {profile.emails.map((email) => (
            <Button key={email} href={`mailto:${email}`} variant="outline">
              {email}
            </Button>
          ))}
          <Button href={profile.linkedin} target="_blank" rel="noopener noreferrer" variant="outline">
            LinkedIn
          </Button>
          <Button href={profile.github} target="_blank" rel="noopener noreferrer" variant="outline">
            GitHub
          </Button>
        </div>

        <p className="text-sm font-bold">{profile.phone}</p>

        <p className="border-t-[3px] border-border-black pt-6 text-sm font-bold uppercase tracking-wide">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
