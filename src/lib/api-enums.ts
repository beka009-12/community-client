// Enum values exactly as the Django API sends them (GET /api/ru/choices/).
// Shared by server and client code.

export const POSITIONS = [
  "Frontend_Developer",
  "Backend_Developer",
  "Fullstack_Developer",
  "UI_UX_Designer",
  "QA_Engineer",
  "Mobile_Developer",
  "AI_ML_Engineer",
] as const;
export type Position = (typeof POSITIONS)[number];

export const isPosition = (value: unknown): value is Position => (POSITIONS as readonly unknown[]).includes(value);

export const PROJECT_STATUSES = ["Planned", "In_progress", "Completed", "Paused"] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const MEMBERSHIP_ROLES = ["Team_Lead", "Member"] as const;
export type MembershipRole = (typeof MEMBERSHIP_ROLES)[number];

// An account's role in the community, not in a project.
export const USER_ROLES = ["Admin", "Member"] as const;
export type UserRole = (typeof USER_ROLES)[number];

export const WORKING_FORMATS = [
  "office",
  "remote",
  "hybrid",
  "freelance",
  "part_time",
  "full_time",
  "contract",
  "internship",
  "flexible",
] as const;
export type WorkingFormat = (typeof WORKING_FORMATS)[number];

// CEFR levels in order, then a native speaker.
export const LANGUAGE_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2", "Native"] as const;
export type LanguageLevel = (typeof LANGUAGE_LEVELS)[number];
