"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Database } from "lucide-react";
import type { University } from "@/lib/types";
import { CollegeCard } from "@/components/college-card";
import { Skeleton } from "@/components/ui/modules";

type DirectoryResponse = { results?: University[]; total?: number; error?: string };

export function DirectoryPreview() {
  const [data, setData] = useState<DirectoryResponse | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/colleges?country=in&q=Indian%20Institute%20of%20Technology%20Bombay", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Directory unavailable");
        return (await response.json()) as DirectoryResponse;
      })
      .then((result) => setData(result))
      .catch((reason: unknown) => {
        if (!(reason instanceof DOMException && reason.name === "AbortError")) setError(true);
      });
    return () => controller.abort();
  }, []);

  return (
    <div className="directory-preview" aria-label="Live Indian institution preview">
      <div className="directory-preview-bar">
        <span><Database size={14} aria-hidden="true" /> India directory</span>
        <span>Live record</span>
      </div>
      <div className="directory-preview-content">
        {error || data?.error ? (
          <p className="preview-note">The directory is temporarily unavailable. Try the full search again shortly.</p>
        ) : !data ? (
          <Skeleton />
        ) : data.results?.[0] ? (
          <CollegeCard university={data.results[0]} />
        ) : (
          <p className="preview-note">No Indian institution records have been loaded yet.</p>
        )}
      </div>
      <Link className="directory-preview-link" href="/explore">Browse the directory <ArrowUpRight size={15} aria-hidden="true" /></Link>
    </div>
  );
}
