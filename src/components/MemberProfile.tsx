import { FC, ReactNode } from "react";
import Avatar from "@/src/ui/Avatar";
import Button from "@/src/ui/Button";
import PageIntro from "@/src/ui/PageIntro";
import Tag from "@/src/ui/Tag";
import Certificates from "@/src/components/member-sections/Certificates";
import EducationList from "@/src/components/member-sections/EducationList";
import Languages from "@/src/components/member-sections/Languages";
import MemberProjects from "@/src/components/member-sections/MemberProjects";
import MemberTeams from "@/src/components/member-sections/MemberTeams";
import ProfileSection from "@/src/components/member-sections/ProfileSection";
import WorkHistory from "@/src/components/member-sections/WorkHistory";
import { positionsLabel } from "@/src/lib/api-labels";
import { fullName } from "@/src/lib/people";
import { typograph } from "@/src/lib/typograph";
import { splitSkills } from "@/src/server/api/joins";
import type { MemberDetail } from "@/src/server/api/schemas";
import scss from "./MemberProfile.module.scss";

interface ProfileLink {
  href: string;
  label: string;
  // A PDF opens in a new tab like the rest, but isn't another website.
  arrow?: boolean;
}

interface Section {
  id: string;
  title: string;
  count?: number;
  content: ReactNode;
}

// One line under the title: where the person is now. A current job wins
// over current studies.
const nowLine = (member: MemberDetail): string | null => {
  const job = member.work.find((item) => item.end_date === null);
  if (job) return `${job.position} в ${job.company}`;
  const study = member.education.find((item) => item.studying_now);
  return study ? `Учится в ${study.institution}` : null;
};

// Scenario 4 in the platform plan: a client checks someone before sending
// a request. Every section the member filled in on their profile shows, in
// the order a client reads a résumé; empty ones are left out, except
// «Проекты», which says it's empty. The API has no join date yet, so
// «В сообществе с …» waits.
const MemberProfile: FC<{ member: MemberDetail }> = ({ member }) => {
  const name = fullName(member);
  // First name over last name, as in the mockup.
  const title = [member.first_name, member.last_name]
    .map((part) => part?.trim())
    .filter(Boolean)
    .join("\n") || name;
  const position = positionsLabel(member.positions);
  const now = nowLine(member);
  const skills = splitSkills(member.skills);
  const leads =
    member.projects.some((project) => project.role === "Team_Lead") ||
    member.teams.some((team) => team.role === "Team_Lead");
  // Everyone here is a member: only a role that says more gets a tag.
  const badges = [member.role === "Admin" && "Администратор", leads && "Тимлид"].filter(
    (badge): badge is string => Boolean(badge),
  );

  // Only links the member actually filled in — no dead buttons.
  const links = [
    member.github && { href: member.github, label: "GitHub" },
    member.linkedin && { href: member.linkedin, label: "LinkedIn" },
    member.portfolio && { href: member.portfolio, label: "Портфолио" },
    member.resume && { href: member.resume, label: "Резюме, PDF", arrow: false },
  ].filter((link): link is ProfileLink => Boolean(link));

  const main: (Section | false | "")[] = [
    member.bio.trim() && {
      id: "about",
      title: "О себе",
      content: <p className={scss.bio}>{typograph(member.bio.trim())}</p>,
    },
    {
      id: "projects",
      title: "Проекты",
      count: member.projects.length,
      content: <MemberProjects projects={member.projects} />,
    },
    member.work.length > 0 && {
      id: "work",
      title: "Опыт работы",
      content: <WorkHistory work={member.work} />,
    },
    member.education.length > 0 && {
      id: "education",
      title: "Образование",
      content: <EducationList education={member.education} />,
    },
    member.certificates.length > 0 && {
      id: "certificates",
      title: "Сертификаты",
      count: member.certificates.length,
      content: <Certificates certificates={member.certificates} />,
    },
  ];

  // Short lists share one card beside the résumé instead of a row each.
  const side: (Section | false)[] = [
    skills.length > 0 && {
      id: "skills",
      title: "Навыки",
      count: skills.length,
      content: (
        <ul className={scss.skills}>
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      ),
    },
    member.languages.length > 0 && {
      id: "languages",
      title: "Языки",
      content: <Languages languages={member.languages} />,
    },
    member.teams.length > 0 && {
      id: "teams",
      title: member.teams.length > 1 ? "Команды" : "Команда",
      content: <MemberTeams teams={member.teams} />,
    },
  ];
  const isSection = (section: Section | false | ""): section is Section => Boolean(section);
  const mainSections = main.filter(isSection);
  const sideSections = side.filter(isSection);

  return (
    <article>
      <PageIntro
        className={scss.intro}
        crumb="Все участники"
        crumbHref="/team"
        tags={
          badges.length > 0 ? (
            <>
              {badges.map((badge) => (
                <Tag key={badge} tone="accent">
                  {badge}
                </Tag>
              ))}
            </>
          ) : undefined
        }
        title={title}
        media={
          <div className={scss.photo}>
            <Avatar
              src={member.avatar}
              name={name}
              sizes="320px"
              imageClassName={scss.photo__img}
              fallbackClassName={scss.photo__initials}
              eager
            />
          </div>
        }
      >
        {position && <p className={scss.position}>{position}</p>}
        {now && <p className={scss.now}>{now}</p>}
        {links.length > 0 && (
          <ul className={scss.links}>
            {links.map((link) => (
              <li key={link.label}>
                <Button href={link.href} variant="secondary" external arrow={link.arrow ?? true}>
                  {link.label}
                </Button>
              </li>
            ))}
          </ul>
        )}
      </PageIntro>

      <div className={`container ${scss.body} ${sideSections.length > 0 ? "" : scss["body--single"]}`}>
        <div className={scss.main}>
          {mainSections.map((section) => (
            <ProfileSection key={section.id} id={section.id} title={section.title} count={section.count}>
              {section.content}
            </ProfileSection>
          ))}
        </div>

        {sideSections.length > 0 && (
          <aside className={scss.side} aria-label="Навыки и языки">
            {sideSections.map((section) => (
              <ProfileSection
                key={section.id}
                id={section.id}
                title={section.title}
                count={section.count}
                size="aside"
              >
                {section.content}
              </ProfileSection>
            ))}
          </aside>
        )}
      </div>
    </article>
  );
};

export default MemberProfile;
