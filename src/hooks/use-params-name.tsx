"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Parse guest name tokens from `?to=` query parameter or `/[key]/[guest]` path segment.
 */
export function useParamsName(): string[] {
  const params = useParams<{ key?: string; guest?: string }>();
  const [name, setName] = useState<string[]>(() => {
    if (typeof params?.guest === "string" && params.guest.trim()) {
      return decodeURIComponent(params.guest).split("_");
    }
    return [];
  });

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const toParam = urlParams.get("to");
    if (toParam) {
      setName(toParam.split("_"));
      return;
    }

    if (typeof params?.guest === "string" && params.guest.trim()) {
      setName(decodeURIComponent(params.guest).split("_"));
    } else {
      setName([]);
    }
  }, [params?.guest]);

  return name;
}
