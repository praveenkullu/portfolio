import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Section } from "@/components/ui/Section";
import { blogs } from "@/content/blogs";

export function StarredBlogs() {
  const starred = blogs.filter((blog) => blog.starred);

  return (
    <Section id="blogs" heading="Featured Posts" accent="var(--accent-purple)">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {starred.map((blog) => (
          <a
            key={blog.title}
            href={blog.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Card className="flex h-full flex-col">
              <h3 className="mb-2 text-lg font-black">{blog.title}</h3>
              <p className="mb-4 flex-1 text-sm font-medium leading-relaxed">
                {blog.description}
              </p>
              <div className="flex flex-wrap items-end justify-between gap-2">
                <Chip accent="var(--accent-purple)">
                  {blog.category === "technical" ? "Technical" : "Personal"}
                </Chip>
                <span className="text-xs font-medium text-gray-600">
                  {new Date(blog.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                  })}
                </span>
              </div>
            </Card>
          </a>
        ))}
      </div>
    </Section>
  );
}
