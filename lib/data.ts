export type Project = {
  title: string;
  description: string;
};

export const profileData = {
  name: "임민혁",
  tagline: "안녕하세요! 사용자 경험을 설계하는 프론트엔드 개발자 임민혁입니다.",
  role: "컴퓨터공학과 학생 / 주니어 개발자",
  techStack: ["TypeScript", "Python", "C++", "Node.js"],
  projects: [
    {
      title: "Sleep",
      description: "열심히 자는 겁니다."
    }
  ] as Project[],
  social: {
    email: "st295083@gmail.com",
    github: "https://github.com/",
    blogOrLinkedIn: "https://www.linkedin.com/"
  }
};
