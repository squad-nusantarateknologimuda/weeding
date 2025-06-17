import React from "react";

export default function FloatingMusic({
  isPlaying,
  toggleMusic,
}: {
  isPlaying: boolean;
  toggleMusic: () => void;
}) {
  return (
    <div className="fixed bottom-8 right-4 z-[9999]">
      <button
        onClick={toggleMusic}
        className="bg-black/70 text-white p-3 rounded-full shadow-lg hover:bg-black/80 transition-all duration-300"
      >
        {isPlaying ? (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 9v6m4-6v6"
            />
          </svg>
        ) : (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293H15a2 2 0 012 2v0a2 2 0 01-2 2h-1.586a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 0010 14H9a2 2 0 01-2-2v0a2 2 0 012-2z"
            />
          </svg>
        )}
      </button>
    </div>
  );
}
