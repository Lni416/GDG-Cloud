import { FolderGit2 } from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";
import { profileData } from "@/lib/data";

export default function Projects() {
  return (
    <SectionWrapper
      id="projects"
      className="rounded-2xl border border-slate-700/60 bg-card/80 p-6 shadow-lg backdrop-blur sm:p-8"
    >
      <h2 className="text-xl font-semibold sm:text-2xl">주요 프로젝트</h2>
      <div className="mt-5 space-y-4">
        {profileData.projects.map((project) => (
          <article
            key={project.title}
            className="rounded-xl border border-slate-700 bg-slate-900/60 p-4 transition-colors hover:border-accent/70"
          >
            <div className="flex items-center gap-2">
              <FolderGit2 size={18} className="text-accent" />
              <h3 className="text-lg font-semibold">{project.title}</h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.description}</p>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
