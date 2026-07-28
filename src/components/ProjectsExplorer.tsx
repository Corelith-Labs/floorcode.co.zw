"use client";

import Image from "next/image";
import { useState } from "react";
import { Gallery } from "./Gallery";
import { Rule } from "./ui";
import { projects, projectCategories } from "@/content/projects";

export function ProjectsExplorer() {
  const [filter, setFilter] = useState<string>("All");
  const visible =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2"
      >
        {projectCategories.map((category) => {
          const active = filter === category;
          const count =
            category === "All"
              ? projects.length
              : projects.filter((p) => p.category === category).length;
          if (count === 0) return null;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              aria-pressed={active}
              className={`border px-4 py-2 text-sm transition-colors ${
                active
                  ? "border-accent-fill bg-accent-fill text-white"
                  : "border-border-strong text-ink-muted hover:border-accent hover:text-accent-text"
              }`}
            >
              {category}
              <span className="ml-2 text-xs opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-14 space-y-20">
        {visible.map((project) => (
          <article
            key={project.slug}
            id={project.slug}
            className="scroll-mt-28"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <header className="lg:col-span-4">
                <p className="eyebrow mb-3">{project.category}</p>
                <h2 className="text-[length:var(--text-display-4)] text-ink">
                  {project.title}
                </h2>
                <p className="mt-1 text-ink-muted">{project.location}</p>
                <Rule className="my-5" />
                <p className="text-ink-muted">{project.summary}</p>
                <p className="mt-4 border-l-2 border-accent pl-4 text-sm text-ink">
                  {project.outcome}
                </p>
              </header>

              <div className="lg:col-span-8">
                {project.images.length > 1 ? (
                  <Gallery images={project.images} />
                ) : (
                  <div className="relative aspect-16/10 bg-surface-muted">
                    <Image
                      src={project.images[0].src}
                      alt={project.images[0].alt}
                      fill
                      sizes="(min-width: 1024px) 60vw, 90vw"
                      className="object-cover"
                    />
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
