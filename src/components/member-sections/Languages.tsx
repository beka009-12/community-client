import { FC } from "react";
import { LANGUAGE_LEVELS, type LanguageLevel } from "@/src/lib/api-enums";
import { LANGUAGE_LEVEL_LABELS } from "@/src/lib/api-labels";
import type { Language } from "@/src/server/api/schemas";
import scss from "./Languages.module.scss";

// Six CEFR steps; a native speaker fills them all.
const STEPS = LANGUAGE_LEVELS.filter((level) => level !== "Native");
const filledSteps = (level: LanguageLevel): number =>
  level === "Native" ? STEPS.length : STEPS.indexOf(level) + 1;

const byLevel = (a: Language, b: Language): number =>
  (b.level ? LANGUAGE_LEVELS.indexOf(b.level) : -1) - (a.level ? LANGUAGE_LEVELS.indexOf(a.level) : -1);

const Languages: FC<{ languages: Language[] }> = ({ languages }) => (
  <ul className={scss.list}>
    {[...languages].sort(byLevel).map(({ id, name, level }) => (
      <li key={id} className={scss.item}>
        <div className={scss.head}>
          <span className={scss.name}>{name}</span>
          {level && (
            <span className={scss.level}>
              {level === "Native" ? LANGUAGE_LEVEL_LABELS.Native : `${level}, ${LANGUAGE_LEVEL_LABELS[level].toLowerCase()}`}
            </span>
          )}
        </div>
        {level && (
          <span className={scss.meter} aria-hidden="true">
            {STEPS.map((step, index) => (
              <span key={step} className={scss.step} data-on={index < filledSteps(level) || undefined} />
            ))}
          </span>
        )}
      </li>
    ))}
  </ul>
);

export default Languages;
