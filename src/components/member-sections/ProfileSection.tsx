import { FC, ReactNode } from "react";
import scss from "./ProfileSection.module.scss";

interface ProfileSectionProps {
  id: string;
  title: string;
  // How many entries the section holds, next to its name.
  count?: number;
  // «aside»: a smaller group inside the side card.
  size?: "main" | "aside";
  children: ReactNode;
}

const ProfileSection: FC<ProfileSectionProps> = ({ id, title, count, size = "main", children }) => (
  <section className={`${scss.section} ${scss[`section--${size}`]}`} aria-labelledby={id}>
    <h2 id={id} className={scss.title}>
      {title}
      {count !== undefined && count > 1 && <span className={scss.count}>{count}</span>}
    </h2>
    {children}
  </section>
);

export default ProfileSection;
