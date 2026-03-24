import SectionWrapper from "@/components/SectionWrapper";
import { profileData } from "@/lib/data";

export default function About() {
  return (
    <SectionWrapper
      id="about"
      className="rounded-2xl border border-slate-700/60 bg-card/80 p-6 shadow-lg backdrop-blur sm:p-8"
    >
      <h2 className="text-xl font-semibold sm:text-2xl">핵심 기술 스택</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {profileData.techStack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-slate-600 bg-slate-800/80 px-3 py-1 text-sm text-slate-100"
          >
            {tech}
          </span>
        ))}
      </div>
    </SectionWrapper>
  );
}
