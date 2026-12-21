const BACKGROUNDS: Record<string, string> = {"studycoach": "#f1edff", "buildquick": "#eeecff", "marketing-boutique": "#efedfb", "thespot": "#fff1e4", "deenconnect": "#edf4ee"};

export function ProjectArt({ id, title }: { id: string; title: string }) {
  return (
    <div className="project-art" style={{ background: BACKGROUNDS[id] }}>
      <img src={`./assets/covers/${id}.webp`} alt={`${title} cover`} loading="lazy" />
    </div>
  );
}
