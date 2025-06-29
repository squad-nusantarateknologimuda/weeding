"use client";

import { useState } from "react";

interface UseCopyReturn {
  copied: boolean;
  copiedIndex: number;
  handleCopy: (text: string, index: number) => void;
}

export function useCopy(timeout: number = 2000): UseCopyReturn {
  const [copied, setCopied] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(0);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setCopiedIndex(index);
    setTimeout(() => setCopied(false), timeout);
  };

  return {
    copied,
    copiedIndex,
    handleCopy,
  };
}
