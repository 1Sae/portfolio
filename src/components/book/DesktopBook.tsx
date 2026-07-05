"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { spreads } from "@/src/data/spreads";
import { pages } from "@/src/data/pages";

export default function DesktopBook() {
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

    const LeftPage =
        spread[0] && pages[spread[0] as keyof typeof pages];

    const RightPage =
        spread[1] && pages[spread[1] as keyof typeof pages];

    const isSinglePage = spread.length === 1;

    const leftPageNumber =
        currentSpread === 0
        ? 1
        : currentSpread === spreads.length - 1
        ? totalPages
        : currentSpread * 2;

    const rightPageNumber =
        currentSpread === 0
        ? null
        : currentSpread === spreads.length - 1
        ? null
        : currentSpread * 2 + 1;

    return (
        <div className="flex flex-col items-center gap-8">
        <div
            className="
            relative
            flex
            overflow-hidden
            rounded-2xl
            border
            border-zinc-800
            bg-zinc-950
            shadow-[0_0_50px_rgba(59,130,246,0.15)]

            h-[850px]
            w-[1400px]
            max-w-[90vw]
            "
        >
            {isSinglePage ? (
            <div className="relative h-full w-full">
                {LeftPage && <LeftPage />}

                <span className="absolute bottom-6 right-8 text-sm text-zinc-500">
                {leftPageNumber}
                </span>
            </div>
            ) : (
            <>
                <div className="relative h-full w-1/2 border-r border-zinc-800">
                {LeftPage && <LeftPage />}

                <span className="absolute bottom-6 left-8 text-sm text-zinc-500">
                    {leftPageNumber}
                </span>
                </div>

                <div className="relative h-full w-1/2">
                {RightPage && <RightPage />}

                <span className="absolute bottom-6 right-8 text-sm text-zinc-500">
                    {rightPageNumber}
                </span>
                </div>
            </>
            )}

            <button
            onClick={previousSpread}
            disabled={currentSpread === 0}
            className="
                absolute
                left-6
                top-1/2
                z-50
                -translate-y-1/2

                flex
                h-14
                w-14
                items-center
                justify-center

                rounded-full

                bg-zinc-900/80
                backdrop-blur-md

                border
                border-zinc-700

                text-white

                transition

                hover:border-blue-500
                hover:text-blue-400

                disabled:cursor-not-allowed
                disabled:opacity-30
            "
            >
            <ChevronLeft size={28} />
            </button>

            <button
            onClick={nextSpread}
            disabled={currentSpread === spreads.length - 1}
            className="
                absolute
                right-6
                top-1/2
                z-50
                -translate-y-1/2

                flex
                h-14
                w-14
                items-center
                justify-center

                rounded-full

                bg-zinc-900/80
                backdrop-blur-md

                border
                border-zinc-700

                text-white

                transition

                hover:border-purple-500
                hover:text-purple-400

                disabled:cursor-not-allowed
                disabled:opacity-30
            "
            >
            <ChevronRight size={28} />
            </button>
        </div>
        </div>
    );
}