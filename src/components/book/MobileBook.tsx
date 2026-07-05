"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { pages } from "@/src/data/pages";
import { spreads } from "@/src/data/spreads";

export default function MobileBook() {
  const [currentSpread, setCurrentSpread] = useState(0);

  const totalPages = Object.keys(pages).length;

  const nextSpread = () => {
    if (currentSpread < spreads.length - 1) {
      setCurrentSpread((prev) => prev + 1);
    }
  };

  const previousSpread = () => {
    if (currentSpread > 0) {
      setCurrentSpread((prev) => prev - 1);
    }
  };

  const spread = spreads[currentSpread];

  const CurrentPage =
    spread[0] && pages[spread[0] as keyof typeof pages];

  const pageNumber =
    currentSpread === 0
      ? 1
      : currentSpread === spreads.length - 1
      ? totalPages
      : currentSpread * 2;

  return (
    <div className="flex flex-col w-full justify-center px-4 py-2">
      <div
        className="
          flex
          h-[calc(100vh-5rem)]
          flex-col
          overflow-hidden
          rounded-2xl
          border
          border-zinc-800
          bg-zinc-950
          shadow-[0_0_40px_rgba(59,130,246,0.15)]
        "
      >
        <div className="relative flex-1 overflow-y-auto">
          {CurrentPage && <CurrentPage />}
        </div>

        <div
          className="
            flex
            h-16
            items-center
            justify-center
            gap-8
            border-t
            border-zinc-800
            bg-zinc-950
          "
        >
          <button
            onClick={previousSpread}
            disabled={currentSpread === 0}
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              border
              border-zinc-700
              bg-zinc-900/80
              text-white
              transition
              hover:border-blue-500
              hover:text-blue-400
              disabled:cursor-not-allowed
              disabled:opacity-30
            "
          >
            <ChevronLeft size={20} />
          </button>

          <span className="text-sm text-zinc-400">
            {pageNumber} / {totalPages}
          </span>

          <button
            onClick={nextSpread}
            disabled={currentSpread === spreads.length - 1}
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              border
              border-zinc-700
              bg-zinc-900/80
              text-white
              transition
              hover:border-purple-500
              hover:text-purple-400
              disabled:cursor-not-allowed
              disabled:opacity-30
            "
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}