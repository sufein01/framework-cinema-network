export type Role = "graduate" | "producer";

export type Discipline =
  | "Directing"
  | "Cinematography"
  | "Editing"
  | "Sound Design"
  | "Screenwriting"
  | "Production Design";

export type ScriptGenre =
  | "Drama"
  | "Thriller"
  | "Documentary"
  | "Comedy"
  | "Short Film";

export type ScriptStatus =
  | "Seeking Producer"
  | "In Development"
  | "Ready to Shoot"
  | "Open to Co-Production";

export type OpportunityCategory =
  | "Editing"
  | "Sound"
  | "Cinematography"
  | "Directing"
  | "Production Assistant"
  | "Internship";

export type ApplicationStatus =
  | "New"
  | "Under Review"
  | "Shortlisted"
  | "Interested"
  | "Pass";

export interface Filmmaker {
  id: string;
  name: string;
  role: string;
  discipline: Discipline;
  location: string;
  bio: string;
  skills: string[];
  image: string;
  featured?: boolean;
  availableFor: string;
}

export interface VideoDemo {
  id: string;
  creatorId: string;
  title: string;
  duration: string;
  category: Discipline;
  thumbnail: string;
  tools: string[];
  constraint: string;
  problemSolved: string;
  description: string;
  frameNotes: string;
}

export interface ScriptProject {
  id: string;
  title: string;
  genre: ScriptGenre;
  director: string;
  directorId: string;
  logline: string;
  budgetCategory: string;
  budgetDh: string;
  locations: number;
  actors: number;
  shootingDuration: string;
  status: ScriptStatus;
  format: string;
  language: string;
  synopsis: string;
  directorStatement: string;
  visual: string;
  keyRoles: string[];
  createdAt: string;
}

export interface Opportunity {
  id: string;
  title: string;
  project: string;
  company: string;
  location: string;
  type: string;
  requiredRole: string;
  category: OpportunityCategory;
  experience: string;
  deadline: string;
  thumbnail: string;
  description: string;
  deliverables: string[];
  compensationDh: string;
  microDemoRequired: boolean;
  postedAt: string;
}

export interface Application {
  id: string;
  type: "opportunity" | "script-call" | "micro-pitch";
  opportunityId?: string;
  projectTitle: string;
  recipientName: string;
  graduateName: string;
  graduateRole: string;
  graduateLocation: string;
  avatar: string;
  demoId: string;
  demoTitle: string;
  whyInterested: string;
  contribution: string;
  availabilityEquipment: string;
  appliedAt: string;
  status: ApplicationStatus;
  responseNote?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
  kind: "application" | "invitation" | "shortlist" | "system";
}

export interface ToastMessage {
  id: string;
  text: string;
  tone: "success" | "info" | "neutral";
}
