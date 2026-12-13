import { FC } from "react";
import Avatar from "@/src/ui/Avatar";
import { MEMBERSHIP_ROLE_LABELS } from "@/src/lib/api-labels";
import type { MemberTeam } from "@/src/server/api/schemas";
import scss from "./MemberTeams.module.scss";

// The site has no team pages yet, so the rows don't link anywhere.
const MemberTeams: FC<{ teams: MemberTeam[] }> = ({ teams }) => (
  <ul className={scss.list}>
    {teams.map((team) => (
      <li key={team.id} className={scss.row}>
        <span className={scss.logo}>
          <Avatar src={team.image} name={team.name} sizes="44px" fallbackClassName={scss.logo__initials} />
        </span>
        <span className={scss.text}>
          <span className={scss.name}>{team.name}</span>
          <span className={scss.role}>{MEMBERSHIP_ROLE_LABELS[team.role]}</span>
        </span>
      </li>
    ))}
  </ul>
);

export default MemberTeams;
