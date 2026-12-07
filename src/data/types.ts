export type WorkExperience = {
  company: string;
  period: string;
  roles: {
    title: string;
    period: string;
    description: string;
  }[];
};

export type SkillGroup = {
  title: string;
  description: string;
  technologies: string[];
};

export type Race = {
  date: string; // YYYY-MM-DD
  name: string;
  distance: string; // "5K" | "10K" | "21K" | "42K"...
  location?: string;
  result?: string;
  images?: string[];
};
