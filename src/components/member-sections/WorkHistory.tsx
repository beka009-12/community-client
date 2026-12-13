import { FC } from "react";
import Timeline from "./Timeline";
import { WORKING_FORMAT_LABELS } from "@/src/lib/api-labels";
import { durationLabel, monthRange } from "@/src/lib/dates";
import type { WorkExperience } from "@/src/server/api/schemas";

// Current jobs first, then by start date.
const byRecent = (a: WorkExperience, b: WorkExperience): number =>
  Number(a.end_date !== null) - Number(b.end_date !== null) || b.start_date.localeCompare(a.start_date);

const WorkHistory: FC<{ work: WorkExperience[] }> = ({ work }) => (
  <Timeline
    entries={[...work].sort(byRecent).map((job) => ({
      id: job.id,
      period: monthRange(job.start_date, job.end_date),
      note: job.end_date && durationLabel(job.start_date, job.end_date),
      title: job.company,
      tag: job.working_format && WORKING_FORMAT_LABELS[job.working_format],
      subtitle: job.position,
      body: job.achievements,
    }))}
  />
);

export default WorkHistory;
