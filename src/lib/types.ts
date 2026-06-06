export type Service = {
  slug: string;
  title: string;
  summary: string;
  paragraphs: string[];
  areas: string[];
  image: string;
};

export type TeamMember = {
  id: string;
  name: string;
  photo: string;
  role?: string;
  expertise?: string;
  summary?: string;
  email?: string;
  linkedIn?: string;
  bio: string[];
};
