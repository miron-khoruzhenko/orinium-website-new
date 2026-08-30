// types/sanity.d.ts

// === Homepage Section Types ===

export type HeroData = {
  slogan: string;
  title: string;
  subtitle: string;
};

export type AboutData = {
  title: string;
  content: any[]; // Portable Text
  imageUrl: string;
  imageAlt: string;
  subsection_title: string;
  subsection_items: { item_title: string; item_content: string }[];
};

export type ProjectCard = {
  _id: string;
  slug: string;
  name: string;
  imageUrl: string;
  imageAlt?: string | null;
  title: string;
  subtitle: string;
  content: any[] | string; // Portable Text or plain string
  specs?: string[];
};

export type ProjectSectionData = {
  title: string;
  subtitle: string;
  projects: ProjectCard[];
};

export type RndData = {
  title: string;
  content: any[];
  subsection_items: { 
    item_title: string 
    item_content: string
  }[];
};

export type Partner = {
  name: string;
  website: string;
  logoUrl?: string;
  logoAlt?: string;
};
export type PartnersData = {
  title: string;
  subtitle: string;
  partners: Partner[];
};

export type TeamMember = {
  name: string;
  status: string;
  profilePictureUrl: string;
  alt: string | null;
};
export type TeamData = {
  title: string;
  subtitle: string;
  founders: TeamMember[];
  leads: TeamMember[];
};

export type HomePageData = {
  hero: HeroData;
  about: AboutData;
  rnd: RndData;
  projectSection: ProjectSectionData;
  partners: PartnersData;
  team: TeamData;        
};

// === Team Page Types ===

export type TeamMemberSocials = {
  github?: string;
  linkedin?: string;
  x?: string;
  instagram?: string;
};

export type TeamMemberProfile = {
  _id: string;
  name: string;
  profilePictureUrl?: string;
  profilePictureAlt?: string;
  socials?: TeamMemberSocials;
};

export type MemberWithRole = {
  role: string;
  member: TeamMemberProfile;
};

export interface Department {
  name: string;
  leader?: MemberWithRole;
  members?: MemberWithRole[];
};

export type TeamPageData = {
  title: string;
  subtitle: string;
  foundersTitle: string;
  founders: MemberWithRole[];
  departmentsTitle: string;
  departments: Department[];
};