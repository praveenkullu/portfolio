import { Button } from "@/components/ui/Button";
import { profile } from "@/content/profile";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/blogs", label: "Blogs" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-border-black bg-background">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3 sm:px-10">
        <a
          href="#"
          className="flex h-10 w-10 items-center justify-center rounded-md border-[3px] border-border-black bg-accent-yellow font-black shadow-brutal-sm"
        >
          {profile.initials}
        </a>
        <nav className="hidden gap-6 text-sm font-bold uppercase tracking-wide sm:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="hover:underline">
              {link.label}
            </a>
          ))}
        </nav>
        <Button href="#contact" className="hidden sm:inline-flex">
          Contact Me
        </Button>
        <Button href="#contact" className="px-3 py-2 text-xs sm:hidden">
          Contact
        </Button>
      </div>
    </header>
  );
}
