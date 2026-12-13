import { FC } from "react";
import Link from "next/link";
import ProjectCover from "@/src/ui/ProjectCover";
import StatusPill from "@/src/ui/StatusPill";
import { MEMBERSHIP_ROLE_LABELS } from "@/src/lib/api-labels";
import type { MemberProject } from "@/src/server/api/schemas";
import scss from "./MemberProjects.module.scss";

// Work in progress first, then launched, then the rest: what the person is
// busy with now is what a client asks about.
const STATUS_ORDER = ["In_progress", "Completed", "Planned", "Paused"] as const;
const byStatus = (a: MemberProject, b: MemberProject): number =>
  STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status);

const MemberProjects: FC<{ projects: MemberProject[] }> = ({ projects }) => {
  if (projects.length === 0) {
    return <p className={scss.empty}>Пока не участвует в проектах сообщества.</p>;
  }

  return (
    <ul className={scss.grid}>
      {[...projects].sort(byStatus).map((project) => (
        <li key={project.id}>
          <Link href={`/projects/${project.id}`} className={scss.card}>
            <span className={scss.card__cover}>
              <ProjectCover src={project.image} name={project.name} sizes="(max-width: 767px) 100vw, 440px" />
            </span>
            <span className={scss.card__name}>{project.name}</span>
            <span className={scss.card__meta}>
              <span className={scss.card__role}>{MEMBERSHIP_ROLE_LABELS[project.role]}</span>
              <StatusPill status={project.status} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default MemberProjects;
