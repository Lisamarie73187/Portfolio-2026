export interface TechStackItem {
  /** Technology name, e.g. "TypeScript". */
  name: string;
  /** Optional one-line explanation of how it's used in this project. */
  description?: string;
}

export interface ProjectFeature {
  /** Short feature title, e.g. "Real-time Sync". */
  title: string;
  /** One-line description of what the feature does. */
  description: string;
}

export interface ProjectLink {
  /** Button text, e.g. "View code on GitHub". */
  label: string;
  url: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  /** A single year (2026) or a range string ("2018–2022"). */
  year: number | string;
  role: string;
  /** Optional category label, e.g. "Personal Project", "Client Work". */
  projectType?: string;
  tags: string[];
  /** Image shown on the gallery card and (by default) the project detail page. */
  coverImage: string;
  /** Optional image for the Home page featured card. Falls back to `coverImage` when omitted. */
  homeImage?: string;
  gallery: string[];
  /** Per-technology blurbs shown in the detail-page "Tech Stack" section. */
  techStack: TechStackItem[];
  /** Highlighted capabilities shown in the detail-page "Main Features" section. */
  features: ProjectFeature[];
  /** Optional external links (repo, app store, live site) shown on the detail page. */
  links?: ProjectLink[];
}

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface SkillGroup {
  label: string;
  skills: string[];
}

export interface EducationEntry {
  school: string;
  credential: string;
  period: string;
}

export interface VolunteerEntry {
  organization: string;
  role: string;
}

export interface ResumeData {
  summary: string;
  experience: ExperienceEntry[];
  skills: SkillGroup[];
  education: EducationEntry[];
  volunteer?: VolunteerEntry[];
  pdfUrl: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface ProjectPageBullet {
  title: string;
  description: string;
}

export interface ProjectPageImage {
  src: string;
  alt: string;
  /** Intrinsic pixel size; lets the browser reserve space before the image loads. */
  width?: number;
  height?: number;
  /** Renders narrower than the full content width, centered. For diagrams that read fine smaller. */
  compact?: boolean;
}

export interface ProjectPageFact {
  label: string;
  value: string;
}

/** One column of a side-by-side block: prose, a titled list, or both. */
export interface ProjectPageColumn {
  heading: string;
  paragraphs?: string[];
  items?: ProjectPageBullet[];
}

export interface ProjectPageSection {
  heading: string;
  paragraphs: string[];
  /** Optional titled list shown after the paragraphs. */
  bullets?: ProjectPageBullet[];
  /** Optional images shown after the text (or beside the bullets in a split layout). */
  images?: ProjectPageImage[];
  /** "split" puts the bullets in a single column with the images beside them on wide screens. */
  layout?: 'split';
}

/** Extra content for a project's in-depth page. Title, tags, role, links etc. come from `Project`. */
export interface ProjectPageContent {
  slug: string;
  /** Large page headline, e.g. "Turning a PDF into a draft listing". */
  headline: string;
  /** One or two sentences under the headline. */
  intro: string;
  /** Optional images shown side by side in the header, under the link buttons. */
  headerImages?: ProjectPageImage[];
  /** Optional summary bar under the header images, e.g. Role / Status / Running cost. */
  facts?: ProjectPageFact[];
  /** Optional technologies shown as chips under a "Built with" heading. */
  builtWith?: string[];
  sections: ProjectPageSection[];
  /** Optional side-by-side columns shown after the sections, e.g. "Where it landed" / "What I'd change next". */
  columns?: ProjectPageColumn[];
}
