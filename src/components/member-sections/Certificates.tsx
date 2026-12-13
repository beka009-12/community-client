import { FC } from "react";
import Image from "next/image";
import { monthYear } from "@/src/lib/dates";
import { typograph } from "@/src/lib/typograph";
import type { Certificate } from "@/src/server/api/schemas";
import scss from "./Certificates.module.scss";

const byRecent = (a: Certificate, b: Certificate): number => b.issue_date.localeCompare(a.issue_date);

// The scan opens full size in a new tab, so a client can read it.
const Certificates: FC<{ certificates: Certificate[] }> = ({ certificates }) => (
  <ul className={scss.grid}>
    {[...certificates].sort(byRecent).map((certificate) => (
      <li key={certificate.id} className={scss.card}>
        {certificate.image && (
          <a
            href={certificate.image}
            target="_blank"
            rel="noopener noreferrer"
            className={scss.scan}
            aria-label={`${certificate.title} — открыть скан в новой вкладке`}
          >
            <Image src={certificate.image} alt="" fill sizes="(max-width: 900px) 90vw, 360px" className={scss.scan__img} />
          </a>
        )}
        <div className={scss.text}>
          <h3 className={scss.title}>{typograph(certificate.title)}</h3>
          <p className={scss.meta}>
            {[certificate.organization, monthYear(certificate.issue_date)].filter(Boolean).join(", ")}
          </p>
          {certificate.description && <p className={scss.description}>{typograph(certificate.description)}</p>}
        </div>
      </li>
    ))}
  </ul>
);

export default Certificates;
