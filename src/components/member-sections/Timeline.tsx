import { FC } from "react";
import Tag from "@/src/ui/Tag";
import { typograph } from "@/src/lib/typograph";
import scss from "./Timeline.module.scss";

export interface TimelineEntry {
  id: number;
  // «январь 2026 — сейчас», «2023 — 2027»
  period: string;
  // How long it lasted.
  note?: string | null;
  title: string;
  tag?: string | null;
  subtitle?: string;
  body?: string;
}

// Work and education, newest first: the place on the left, its dates on
// the right, the details underneath.
const Timeline: FC<{ entries: TimelineEntry[] }> = ({ entries }) => (
  <ol className={scss.list}>
    {entries.map((entry) => (
      <li key={entry.id} className={scss.entry}>
        <div className={scss.head}>
          <div className={scss.head__main}>
            <h3 className={scss.title}>
              {entry.title}
              {entry.tag && (
                <Tag tone="outline" className={scss.tag}>
                  {entry.tag}
                </Tag>
              )}
            </h3>
            {entry.subtitle && <p className={scss.subtitle}>{entry.subtitle}</p>}
          </div>
          <p className={scss.when}>
            <span>{entry.period}</span>
            {entry.note && <span className={scss.when__note}>{entry.note}</span>}
          </p>
        </div>
        {entry.body && <p className={scss.body}>{typograph(entry.body)}</p>}
      </li>
    ))}
  </ol>
);

export default Timeline;
