import { FC } from "react";
import Timeline from "./Timeline";
import type { Education } from "@/src/server/api/schemas";

const byRecent = (a: Education, b: Education): number =>
  Number(b.studying_now) - Number(a.studying_now) || b.start_year - a.start_year;

const period = (item: Education): string => {
  if (item.studying_now) return `${item.start_year} — сейчас`;
  if (item.end_year && item.end_year !== item.start_year) return `${item.start_year} — ${item.end_year}`;
  return String(item.start_year);
};

const EducationList: FC<{ education: Education[] }> = ({ education }) => (
  <Timeline
    entries={[...education].sort(byRecent).map((item) => ({
      id: item.id,
      period: period(item),
      title: item.institution,
      subtitle: item.specialization,
      body: item.description,
    }))}
  />
);

export default EducationList;
