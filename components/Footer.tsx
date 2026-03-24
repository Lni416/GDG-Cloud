import { Github, Mail, Rss } from "lucide-react";
import { profileData } from "@/lib/data";
import SectionWrapper from "@/components/SectionWrapper";

export default function Footer() {
  return (
    <SectionWrapper className="rounded-2xl border border-slate-700/60 bg-card/80 p-6 shadow-lg backdrop-blur sm:p-8">
      <h2 className="text-xl font-semibold sm:text-2xl">연락처</h2>
      <div className="mt-4 space-y-3 text-sm">
        <a
          href={`mailto:${profileData.social.email}`}
          className="flex items-center gap-2 text-slate-200 transition-colors hover:text-accent"
        >
          <Mail size={16} />
          {profileData.social.email}
        </a>
        <a
          href={profileData.social.github}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-slate-200 transition-colors hover:text-accent"
        >
          <Github size={16} />
          GitHub
        </a>
        <a
          href={profileData.social.blogOrLinkedIn}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-slate-200 transition-colors hover:text-accent"
        >
          <Rss size={16} />
          Blog / LinkedIn
        </a>
      </div>
      <p className="mt-6 text-xs text-muted">
        © {new Date().getFullYear()} {profileData.name}. All rights reserved.
      </p>
    </SectionWrapper>
  );
}
