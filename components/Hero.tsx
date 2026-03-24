import { profileData } from "@/lib/data";
import SectionWrapper from "@/components/SectionWrapper";

export default function Hero() {
  return (
    <SectionWrapper className="rounded-2xl border border-slate-700/60 bg-card/80 p-6 shadow-lg backdrop-blur sm:p-8">
      <p className="text-sm font-medium text-accent">Frontend Portfolio</p>
      <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">{profileData.name}</h1>
      <p className="mt-4 text-base leading-relaxed text-slate-200">{profileData.tagline}</p>
      <p className="mt-3 text-sm text-muted">{profileData.role}</p>
    </SectionWrapper>
  );
}
