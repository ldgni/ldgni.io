"use client";

import { ArrowUpRight } from "lucide-react";
import { type CSSProperties, type PointerEvent, useState } from "react";

type Project = {
  name: string;
  url: string;
  description: string;
  type: string;
  accent: string;
};

// Expose the pointer position to CSS so the card's glow can follow it.
function trackPointer(event: PointerEvent<HTMLAnchorElement>) {
  const card = event.currentTarget;
  const { left, top } = card.getBoundingClientRect();
  card.style.setProperty("--x", `${event.clientX - left}px`);
  card.style.setProperty("--y", `${event.clientY - top}px`);
}

export default function ProjectList({ projects }: { projects: Project[] }) {
  const [ambient, setAmbient] = useState("transparent");
  const [isAmbientVisible, setIsAmbientVisible] = useState(false);

  return (
    <>
      <div
        aria-hidden="true"
        className="ambient"
        data-visible={isAmbientVisible}
        style={{ "--ambient": ambient } as CSSProperties}
      />
      <ul className="space-y-4 text-sm">
        {projects.map((project) => (
          <li key={project.url}>
            <a
              href={project.url}
              target="_blank"
              onPointerEnter={() => {
                setAmbient(project.accent);
                setIsAmbientVisible(true);
              }}
              onPointerMove={trackPointer}
              onPointerLeave={() => setIsAmbientVisible(false)}
              style={{ "--accent": project.accent } as CSSProperties}
              className="project-card group bg-card/60 hover:bg-card focus-visible:bg-card relative isolate flex items-center gap-3.5 rounded-xl border p-3.5 transition duration-500 ease-out motion-safe:hover:-translate-y-0.5 motion-safe:focus-visible:-translate-y-0.5">
              <div
                aria-hidden="true"
                className="project-icon bg-foreground text-background flex size-9 shrink-0 items-center justify-center rounded-[10px] text-lg font-bold">
                {project.name.charAt(0)}
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="font-medium">{project.name}</h2>
                <p className="text-muted-foreground group-hover:text-foreground/70 group-focus-visible:text-foreground/70 transition-colors duration-500">
                  {project.description}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <ArrowUpRight
                  aria-hidden="true"
                  className="text-muted-foreground hidden size-4 -translate-x-1 translate-y-1 opacity-0 transition duration-500 ease-out group-hover:translate-0 group-hover:opacity-100 group-focus-visible:translate-0 group-focus-visible:opacity-100 sm:block"
                />
                <span className="bg-muted text-muted-foreground rounded-full border px-2 py-0.5 text-xs">
                  {project.type}
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
