"use client";

import { Badge } from "./ui/modules";
import type { University } from "@/lib/types";
import { ArrowUpRight, MapPin } from "lucide-react";

export function CollegeCard({ university }: { university: University; index?: number }) {
  return (
    <article className="record-card">
      <div className="record-card-head">
        <span>INSTITUTION RECORD</span>
        <span>{university.country}</span>
      </div>
      <div className="record-card-main">
        <h3>{university.name}</h3>
        <p><MapPin size={14} aria-hidden="true" />{university.location}</p>
      </div>
      <dl className="record-card-data">
        <div><dt>Programs</dt><dd><Badge>Unavailable</Badge></dd></div>
        <div><dt>Fees & admissions</dt><dd><Badge>Unavailable</Badge></dd></div>
      </dl>
      <div className="record-card-foot">
        <span>{university.verifiedAt ? `Retrieved ${university.verifiedAt}` : "Directory record"}</span>
        {university.sourceUrl && (
          <a href={university.sourceUrl} target="_blank" rel="noopener noreferrer">
            View source <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
