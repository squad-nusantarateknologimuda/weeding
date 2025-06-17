"use client";

import { useState, useEffect } from "react";

export function useParamsName(): string[] {
  const [name, setName] = useState<string[]>([]);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const toParam = urlParams.get("to");
    if (toParam) {
      setName(toParam.split("_"));
    }
  }, []);

  return name;
}
