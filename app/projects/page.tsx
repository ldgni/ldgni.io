const projectItems = [
  {
    name: "Pulse",
    url: "https://pulse-live.vercel.app/",
    description: "Performance tracker for Paris Saint-Germain FC",
    type: "Web",
  },
  {
    name: "Scene",
    url: "https://scene-live.vercel.app/",
    description: "Watchlist manager for movies and TV shows",
    type: "Web",
  },
];

export default function ProjectsPage() {
  return (
    <main>
      <ul className="-mx-3 text-sm">
        {projectItems.map((item) => (
          <li key={item.url} className="group">
            <a
              href={item.url}
              target="_blank"
              className="hover:bg-muted active:bg-muted focus-visible:bg-muted flex gap-4 rounded-xl px-3 pt-4 transition-colors">
              <div
                aria-hidden="true"
                className="bg-foreground text-background flex size-9 shrink-0 items-center justify-center rounded-[10px] text-lg font-bold">
                {item.name.charAt(0)}
              </div>
              <div className="flex min-w-0 flex-1 items-center justify-between gap-4 border-b pb-4 transition-colors group-last:border-transparent group-hover:border-transparent">
                <div className="min-w-0">
                  <h2 className="font-medium">{item.name}</h2>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
                <span className="bg-muted text-muted-foreground shrink-0 rounded-full border px-2 py-0.5 text-xs">
                  {item.type}
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
