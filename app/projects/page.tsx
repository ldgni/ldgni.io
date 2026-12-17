import ProjectList from "@/components/project-list";

const projectItems = [
  {
    name: "Pulse",
    url: "https://pulse-live.vercel.app/",
    description: "Performance tracker for Paris Saint-Germain FC",
    accent: "#da291c",
  },
  {
    name: "Scene",
    url: "https://scene-live.vercel.app/",
    description: "Watchlist manager for movies and TV shows",
    accent: "#f59e0b",
  },
];

export default function ProjectsPage() {
  return (
    <main>
      <ProjectList projects={projectItems} />
    </main>
  );
}
