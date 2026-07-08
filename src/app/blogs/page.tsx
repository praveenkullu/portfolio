import { Contact } from "@/components/sections/Contact";
import { Nav } from "@/components/sections/Nav";
import { StarredBlogs } from "@/components/sections/StarredBlogs";
import { AllBlogs } from "@/components/sections/AllBlogs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blogs — Praveen Kullu",
  description: "Technical and personal blog posts by Praveen Kullu.",
};

export default function BlogsPage() {
  return (
    <div className="flex flex-1 flex-col">
      <Nav />
      <main className="flex flex-1 flex-col">
        <StarredBlogs />
        <AllBlogs />
      </main>
      <Contact />
    </div>
  );
}
